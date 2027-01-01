@rem Builds REJOBAHI-Setup.exe with the compiler that is part of Windows. Nothing is downloaded. usage: build.cmd <output file>
@"%WINDIR%\Microsoft.NET\Framework64\v4.0.30319\csc.exe" /nologo /codepage:65001 /target:winexe /optimize+ /out:"%~1" /reference:System.Windows.Forms.dll,System.Core.dll "%~dp0RejobahiSetup.cs"
