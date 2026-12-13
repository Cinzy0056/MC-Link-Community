import json

import redis

from config import CACHE_PREFIX, CACHE_TTL, REDIS_CONFIG

_client = None


def get_client():
    global _client
    if _client is None:
        _client = redis.Redis(**REDIS_CONFIG)
    return _client


def make_key(name):
    return '{}{}'.format(CACHE_PREFIX, name)


def set_data(name, value):
    get_client().setex(make_key(name), CACHE_TTL, json.dumps(value, ensure_ascii=False))


def get_data(name):
    raw = get_client().get(make_key(name))
    if raw is None:
        return None
    if isinstance(raw, bytes):
        raw = raw.decode('utf-8')
    return json.loads(raw)


def clear_all():
    client = get_client()
    keys = list(client.scan_iter(match='{}*'.format(CACHE_PREFIX)))
    if keys:
        client.delete(*keys)
