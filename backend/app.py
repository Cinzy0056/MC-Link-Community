from flask import Flask, jsonify
from flask_cors import CORS

import cache
import db
import sync
from config import DETAIL_SECTIONS


def ok(data, message='ok'):
    return jsonify({'code': 0, 'message': message, 'data': data})


def fail(message, status=404):
    return jsonify({'code': status, 'message': message, 'data': None}), status


def read_through(section):
    """先读缓存；缓存不存在时回源数据库，写入缓存后再从缓存读取。"""
    data = cache.get_data(section)
    if data is None:
        data = db.read_section(section)
        if data is None:
            return None
        cache.set_data(section, data)
        data = cache.get_data(section)
    return data


def create_app():
    app = Flask(__name__)

    CORS(
        app,
        resources={r'/api/*': {'origins': '*'}},
        methods=['GET', 'POST', 'OPTIONS'],
        allow_headers=['Content-Type', 'Authorization'],
        supports_credentials=False,
    )

    db.init_database()
    sync.sync_all()
    sync.start_sync_task()

    @app.errorhandler(404)
    def not_found(error):
        return fail('接口不存在', 404)

    @app.get('/api/health')
    def health():
        return ok({'status': 'running', 'cache': 'redis', 'database': 'mysql'})

    @app.get('/api/bootstrap')
    def bootstrap():
        data = read_through('bootstrap')
        return ok(data) if data is not None else fail('数据未初始化', 500)

    @app.get('/api/home')
    def home():
        data = read_through('home')
        return ok(data) if data is not None else fail('首页数据不存在', 500)

    @app.get('/api/home/<section_key>')
    def home_section(section_key):
        data = read_through('home') or {}
        if section_key not in data:
            return fail('首页栏目不存在: {}'.format(section_key))
        return ok(data[section_key])

    @app.get('/api/tutorials')
    def tutorials():
        return ok(read_through('tutorials') or [])

    @app.get('/api/tutorials/<slug>')
    def tutorial_detail(slug):
        items = read_through('tutorials') or []
        item = next((row for row in items if row['slug'] == slug), None)
        return ok(item) if item else fail('教程不存在: {}'.format(slug))

    @app.get('/api/<section>')
    def section_list(section):
        if section not in DETAIL_SECTIONS:
            return fail('栏目不存在: {}'.format(section))
        return ok(read_through(section) or [])

    @app.get('/api/<section>/<slug>')
    def section_detail(section, slug):
        if section not in DETAIL_SECTIONS:
            return fail('栏目不存在: {}'.format(section))
        items = read_through(section) or []
        item = next((row for row in items if row['slug'] == slug), None)
        return ok(item) if item else fail('内容不存在: {}'.format(slug))

    @app.post('/api/refresh')
    def refresh():
        result = sync.sync_all()
        return ok({key: (value is not None) for key, value in result.items()}, '缓存已刷新')

    return app


app = create_app()


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=False, use_reloader=False)
