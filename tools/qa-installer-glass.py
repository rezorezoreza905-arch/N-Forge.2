from pathlib import Path
import re
source = Path("installer/main_windows.go").read_text(encoding="utf-8")
checks = {
    "installer source contains DWM backdrop integration": "DwmSetWindowAttribute" in source or "ACCENT_ENABLE_ACRYLICBLURBEHIND" in source,
    "full-window alpha layering does not stack legacy and modern acrylic": "SetLayeredWindowAttributes" not in source,
    "custom icon resource is configured": "NForge.ico" in source or "icon_windows_amd64.syso" in source,
    "uninstaller registration is implemented": "UninstallString" in source,
    "project data retention is mentioned": "Keep" in source or "keep" in source,
}
for name, passed in checks.items():
    print(("PASS" if passed else "FAIL") + "  " + name)
if not all(checks.values()):
    raise SystemExit(1)
