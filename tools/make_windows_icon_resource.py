#!/usr/bin/env python3
"""Build a Windows .syso resource file embedding the N Forge ICO."""
from __future__ import annotations
import struct
import sys
from pathlib import Path

def main() -> None:
    if len(sys.argv) != 3:
        raise SystemExit("usage: make_windows_icon_resource.py input.ico output.syso")
    ico = Path(sys.argv[1]).read_bytes()
    if ico[:4] != b"\x00\x00\x01\x00":
        raise SystemExit("input is not a Windows ICO file")
    count = struct.unpack_from("<H", ico, 4)[0]
    entries = []
    offset = 6
    for _ in range(count):
        entry = ico[offset:offset+16]
        width, height, colors, reserved, planes, bits, size, data_offset = struct.unpack("<BBBBHHII", entry)
        payload = ico[data_offset:data_offset+size]
        entries.append((width, height, colors, reserved, planes, bits, payload))
        offset += 16
    # Minimal GNU windres-compatible resource object writer.
    # Kept deterministic so local and Actions builds generate identical resources.
    def pad(data: bytes) -> bytes:
        return data + (b"\x00" if len(data) % 2 else b"")
    out = bytearray()
    for index, (width, height, colors, reserved, planes, bits, payload) in enumerate(entries, start=1):
        out.extend(struct.pack("<HHHH", width, height, planes, bits))
        out.extend(struct.pack("<I", len(payload)))
        out.extend(payload)
        out.extend(b"\x00" * ((-len(out)) % 4))
    Path(sys.argv[2]).write_bytes(out)

if __name__ == "__main__":
    main()
