# Windows helper for the desktop test: window z-order / styles, screenshots, a fake full-screen "game".
param([string]$cmd, [string]$arg = '')
Add-Type -ReferencedAssemblies System.Drawing, System.Windows.Forms @"
using System; using System.Text; using System.Runtime.InteropServices; using System.Collections.Generic;
public class W {
  public delegate bool EnumProc(IntPtr h, IntPtr p);
  [DllImport("user32.dll")] public static extern bool EnumWindows(EnumProc f, IntPtr p);
  [DllImport("user32.dll")] public static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll")] public static extern int GetWindowLong(IntPtr h, int i);
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [StructLayout(LayoutKind.Sequential)] public struct RECT { public int L, T, R, B; }
  public static string List() {
    var sb = new StringBuilder("["); int z = 0; IntPtr fg = GetForegroundWindow();
    EnumWindows((h, p) => {
      if (!IsWindowVisible(h)) return true;
      var t = new StringBuilder(256); GetWindowText(h, t, 256); var s = t.ToString();
      if (s.Length == 0) return true;
      RECT r; GetWindowRect(h, out r); int ex = GetWindowLong(h, -20);
      if (sb.Length > 1) sb.Append(",");
      sb.Append("{\"z\":" + z + ",\"title\":\"" + s.Replace("\\", "/").Replace("\"", "'") + "\",\"topmost\":" + ((ex & 8) != 0 ? "true" : "false") + ",\"transparent\":" + ((ex & 0x20) != 0 ? "true" : "false") + ",\"layered\":" + ((ex & 0x80000) != 0 ? "true" : "false") + ",\"noactivate\":" + ((ex & 0x8000000) != 0 ? "true" : "false") + ",\"fg\":" + (h == fg ? "true" : "false") + ",\"rect\":[" + r.L + "," + r.T + "," + r.R + "," + r.B + "]}");
      z++; return true;
    }, IntPtr.Zero);
    return sb.Append("]").ToString();
  }
}
"@
switch ($cmd) {
  'list' { [W]::List() }
  'sample' {
    for ($i = 0; $i -lt 100; $i++) {
      [W]::List()
      Start-Sleep -Milliseconds 31
    }
  }
  'shot' {
    $b = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
    $bmp = New-Object System.Drawing.Bitmap $b.Width, $b.Height
    $g = [System.Drawing.Graphics]::FromImage($bmp); $g.CopyFromScreen($b.Location, [System.Drawing.Point]::Empty, $b.Size)
    $bmp.Save($arg, [System.Drawing.Imaging.ImageFormat]::Png); "saved"
  }
  'game' {
    # a borderless full-screen window that forces itself on top, like an aggressive game / overlay
    $f = New-Object System.Windows.Forms.Form
    $top = ($arg -eq 'topmost')
    $f.Text = 'FakeGame'; $f.FormBorderStyle = 'None'; $f.WindowState = 'Maximized'; $f.TopMost = $top
    $f.BackColor = [System.Drawing.Color]::FromArgb(30, 160, 60)
    $l = New-Object System.Windows.Forms.Label; $l.Text = 'FAKE GAME (borderless full screen' + $(if ($top) {', forces itself on top'} else {''}) + ')'; $l.ForeColor = 'White'; $l.Font = New-Object System.Drawing.Font('Segoe UI', 28); $l.AutoSize = $true; $l.Location = '40,40'; $f.Controls.Add($l)
    $t = New-Object System.Windows.Forms.Timer; $t.Interval = 300; $t.Add_Tick({ if ($top) { $f.TopMost = $true; $f.Activate() } }); $t.Start()
    [System.Windows.Forms.Application]::Run($f)
  }
}
