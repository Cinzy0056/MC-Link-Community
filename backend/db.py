import json

import pymysql
from dbutils.pooled_db import PooledDB

from config import DB_CONFIG, DETAIL_SECTIONS, SEED_FILE, TABLE_NAMES

_pool = None


def ensure_database():
    params = {key: value for key, value in DB_CONFIG.items() if key != 'database'}
    conn = pymysql.connect(**params)
    try:
        with conn.cursor() as cursor:
            cursor.execute(
                'CREATE DATABASE IF NOT EXISTS `{}` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci'.format(
                    DB_CONFIG['database']
                )
            )
    finally:
        conn.close()


def get_pool():
    global _pool
    if _pool is None:
        ensure_database()
        _pool = PooledDB(
            creator=pymysql,
            mincached=2,
            maxcached=10,
            maxshared=0,
            maxconnections=20,
            blocking=True,
            maxusage=0,
            ping=4,
            **DB_CONFIG,
        )
    return _pool


def get_connection():
    return get_pool().connection()


def init_schema():
    statements = [
        """
        CREATE TABLE IF NOT EXISTS home_sections (
            section_key VARCHAR(64) NOT NULL PRIMARY KEY,
            payload LONGTEXT NOT NULL,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
        """
    ]

    for table in TABLE_NAMES.values():
        statements.append(
            """
            CREATE TABLE IF NOT EXISTS `{}` (
                slug VARCHAR(64) NOT NULL PRIMARY KEY,
                title VARCHAR(128) NOT NULL,
                category VARCHAR(64),
                subtitle VARCHAR(255),
                lead TEXT,
                sections LONGTEXT,
                slides LONGTEXT,
                banners LONGTEXT,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
            """.format(table)
        )

    conn = get_connection()
    try:
        with conn.cursor() as cursor:
            for statement in statements:
                cursor.execute(statement)
    finally:
        conn.close()


def _dumps(value):
    return json.dumps(value, ensure_ascii=False)


def seed_database():
    with open(SEED_FILE, 'r', encoding='utf-8') as file:
        seed = json.load(file)

    conn = get_connection()
    try:
        with conn.cursor() as cursor:
            home_rows = [(key, _dumps(value)) for key, value in seed.get('home', {}).items()]
            if home_rows:
                cursor.executemany(
                    'INSERT INTO home_sections (section_key, payload) VALUES (%s, %s) '
                    'ON DUPLICATE KEY UPDATE payload = VALUES(payload)',
                    home_rows,
                )

            for section in DETAIL_SECTIONS:
                table = TABLE_NAMES[section]
                rows = []
                for item in seed.get(section, []):
                    rows.append((
                        item['slug'],
                        item.get('title', ''),
                        item.get('category', ''),
                        item.get('subtitle', ''),
                        item.get('lead', ''),
                        _dumps(item.get('sections', [])),
                        _dumps(item.get('slides', [])),
                        _dumps(item.get('banners', [])),
                    ))
                if rows:
                    cursor.executemany(
                        'INSERT INTO `{}` (slug, title, category, subtitle, lead, sections, slides, banners) '
                        'VALUES (%s, %s, %s, %s, %s, %s, %s, %s) '
                        'ON DUPLICATE KEY UPDATE title=VALUES(title), category=VALUES(category), '
                        'subtitle=VALUES(subtitle), lead=VALUES(lead), sections=VALUES(sections), '
                        'slides=VALUES(slides), banners=VALUES(banners)'.format(table),
                        rows,
                    )
    finally:
        conn.close()


def _parse_row(row):
    return {
        'slug': row[0],
        'title': row[1],
        'category': row[2] or '',
        'subtitle': row[3] or '',
        'lead': row[4] or '',
        'sections': json.loads(row[5] or '[]'),
        'slides': json.loads(row[6] or '[]'),
        'banners': json.loads(row[7] or '[]'),
    }


def read_section(section):
    conn = get_connection()
    try:
        with conn.cursor() as cursor:
            if section == 'home':
                cursor.execute('SELECT section_key, payload FROM home_sections')
                return {row[0]: json.loads(row[1]) for row in cursor.fetchall()}

            if section in TABLE_NAMES:
                cursor.execute(
                    'SELECT slug, title, category, subtitle, lead, sections, slides, banners FROM `{}` ORDER BY slug'.format(
                        TABLE_NAMES[section]
                    )
                )
                return [_parse_row(row) for row in cursor.fetchall()]

            if section == 'bootstrap':
                result = {'home': read_section('home')}
                for name in DETAIL_SECTIONS:
                    result[name] = read_section(name)
                return result

            return None
    finally:
        conn.close()


def read_page(section, slug):
    if section not in TABLE_NAMES:
        return None
    conn = get_connection()
    try:
        with conn.cursor() as cursor:
            cursor.execute(
                'SELECT slug, title, category, subtitle, lead, sections, slides, banners '
                'FROM `{}` WHERE slug = %s'.format(TABLE_NAMES[section]),
                (slug,),
            )
            row = cursor.fetchone()
            return _parse_row(row) if row else None
    finally:
        conn.close()


def init_database():
    init_schema()
    seed_database()
