# انتشار N Forge 2.0.9 در GitHub

این مخزن مستقل پروژه است:

https://github.com/rezorezoreza905-arch/N-Forge.2

## انتشار خودکار از ویندوز

1. Git for Windows را نصب کنید.
2. آرشیو سورس را در یک پوشه استخراج کنید.
3. PowerShell را در پوشه ریشه پروژه باز کنید.
4. اجرا کنید:

\`\`\`powershell
.\PUBLISH-TO-GITHUB.ps1
\`\`\`

5. اگر Git درخواست ورود کرد، از Git Credential Manager و مرورگر وارد GitHub شوید.

اسکریپت سورس را به شاخه main می‌فرستد و تگ v2.0.9 را ایجاد می‌کند. GitHub Actions پس از دریافت تگ، برنامه و نصب‌کننده Windows x64 را می‌سازد و ZIP را به GitHub Release پیوست می‌کند.

این اسکریپت فقط به مخزن N-Forge.2 وصل می‌شود و به HomeValueAI دست نمی‌زند.
