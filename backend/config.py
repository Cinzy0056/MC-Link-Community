import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

DB_CONFIG = {
    'host': os.getenv('MYSQL_HOST', 'localhost'),
    'port': int(os.getenv('MYSQL_PORT', 3306)),
    'user': os.getenv('MYSQL_USER', 'cinzy'),
    'password': os.getenv('MYSQL_PASSWORD', '123456'),
    'database': os.getenv('MYSQL_DATABASE', 'minecraft_link'),
    'charset': 'utf8mb4',
    'autocommit': True,
}

REDIS_CONFIG = {
    'host': os.getenv('REDIS_HOST', 'localhost'),
    'port': int(os.getenv('REDIS_PORT', 6379)),
    'db': int(os.getenv('REDIS_DB', 0)),
    'decode_responses': True,
    'socket_connect_timeout': 2,
}

CACHE_PREFIX = 'mc_link:'
CACHE_TTL = int(os.getenv('CACHE_TTL', 300))
SYNC_INTERVAL = int(os.getenv('SYNC_INTERVAL', 10))

SEED_FILE = os.path.join(BASE_DIR, 'seed_data.json')

DETAIL_SECTIONS = ('tutorials', 'server', 'streamer', 'about')
TABLE_NAMES = {
    'tutorials': 'tutorial_pages',
    'server': 'server_pages',
    'streamer': 'streamer_pages',
    'about': 'about_pages',
}
