@echo off
echo Checking environment files...
echo.

if exist "src\environments\environment.ts" (
    echo === environment.ts ===
    type "src\environments\environment.ts"
    echo.
    findstr /C:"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" "src\environments\environment.ts" >nul
    if %errorlevel%==0 (
        echo ✓ API key FOUND in environment.ts
    ) else (
        echo ✗ API key NOT FOUND in environment.ts
    )
) else (
    echo ✗ environment.ts does not exist
)

echo.

if exist "src\environments\environment.prod.ts" (
    echo === environment.prod.ts ===
    type "src\environments\environment.prod.ts"
    echo.
    findstr /C:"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" "src\environments\environment.prod.ts" >nul
    if %errorlevel%==0 (
        echo ✓ API key FOUND in environment.prod.ts
    ) else (
        echo ✗ API key NOT FOUND in environment.prod.ts
    )
) else (
    echo ✗ environment.prod.ts does not exist
)
