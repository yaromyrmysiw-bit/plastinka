# Windows helper for the desktop test: window z-order / styles, screenshots, a fake full-screen "game".
param([string]$cmd, [string]$arg = '')
Add-Type -ReferencedAssemblies System.Drawing, System.Windows.Forms @"
using System; using System.Text; using System.Runtime.InteropServices; using System.Collections.Generic;
public class W {
  [DllImport("user32.dll")] public static extern void keybd_event(byte key, byte scan, uint flags, UIntPtr extra);
  public static void Switch(byte modifier) {
    keybd_event(modifier,0,0,UIntPtr.Zero);
    keybd_event(9,0,0,UIntPtr.Zero);
    System.Threading.Thread.Sleep(100);
    keybd_event(9,0,2,UIntPtr.Zero);
    keybd_event(modifier,0,2,UIntPtr.Zero);
  }
  [DllImport("user32.dll",CharSet=CharSet.Unicode)] static extern bool EnumDisplaySettings(string name,int mode,IntPtr dev);
  [DllImport("user32.dll",CharSet=CharSet.Unicode)] static extern int ChangeDisplaySettings(IntPtr dev,int flags);
  public static int Resize(int x,int y) {
    var dev = Marshal.AllocHGlobal(220);
    try {
      Marshal.Copy(new byte[220],0,dev,220);
      Marshal.WriteInt16(dev,68,220);
      if (!EnumDisplaySettings(null,-1,dev)) return -99;
      Marshal.WriteInt32(dev,72,0x180000);
      Marshal.WriteInt32(dev,172,x);
      Marshal.WriteInt32(dev,176,y);
      return ChangeDisplaySettings(dev,0);
    } finally { Marshal.FreeHGlobal(dev); }
  }
  [DllImport("user32.dll")] public static extern bool SetCursorPos(int x, int y);
  [DllImport("user32.dll")] public static extern void mouse_event(uint f, int x, int y, uint data, UIntPtr extra);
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
  'drag' {
    $xy = $arg.Split(',')
    $x = [int]$xy[0]; $y = [int]$xy[1]
    [void][W]::SetCursorPos($x,$y)
    Start-Sleep -Milliseconds 500
    [W]::mouse_event(2,0,0,0,[UIntPtr]::Zero)
    try {
      for ($i=1; $i -le 12; $i++) {
        [void][W]::SetCursorPos(($x-8*$i),$y)
        Start-Sleep -Milliseconds 40
      }
    } finally { [W]::mouse_event(4,0,0,0,[UIntPtr]::Zero) }
    Start-Sleep -Milliseconds 250
    [W]::List()
    [void][W]::SetCursorPos(20,20)
    Start-Sleep -Milliseconds 400
    [W]::List()
  }
  'resize' {
    $wh = $arg.Split('x')
    [W]::Resize([int]$wh[0],[int]$wh[1])
  }
  'switch' {
    for ($i=0; $i -lt 10; $i++) {
      if ($arg -eq 'alt') { [W]::Switch(18) } else { [W]::Switch(17) }
      Start-Sleep -Milliseconds 650
      [W]::List()
    }
  }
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
