import atexit
import threading
import time

import cache
import db
from config import SYNC_INTERVAL

SECTIONS = ('home', 'tutorials', 'server', 'streamer', 'about', 'bootstrap')

_stop_event = threading.Event()
_worker = None


def sync_section(section):
    data = db.read_section(section)
    if data is None:
        return None
    cache.set_data(section, data)
    return cache.get_data(section)


def sync_all():
    result = {}
    for section in SECTIONS:
        result[section] = sync_section(section)
    return result


def _loop():
    while not _stop_event.wait(SYNC_INTERVAL):
        try:
            sync_all()
        except Exception as exc:
            print('[sync] failed: {}'.format(exc))


def start_sync_task():
    global _worker
    if _worker is not None and _worker.is_alive():
        return
    _stop_event.clear()
    _worker = threading.Thread(target=_loop, daemon=True, name='mc-link-cache-sync')
    _worker.start()
    atexit.register(stop_sync_task)


def stop_sync_task():
    _stop_event.set()
