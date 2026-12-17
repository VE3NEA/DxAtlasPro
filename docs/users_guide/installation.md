# Installation

Download the setup program for Windows, or the archive for Linux, from the
[Download](https://ve3nea.github.io/DxAtlasPro/download.html) page. Check the [System Requirements](system_requirements.md) first.

## Windows

1. Run `DxAtlasProSetup-v.X.Y.exe`, where X.Y is the version number. The setup needs administrator
   rights, and Windows asks for them when it starts;
2. accept the Licence Agreement;
3. if the .NET 10 Runtime or the Microsoft Visual C++ Redistributable is not on the computer, the
   setup downloads and installs it;
4. optionally, tick **Create a desktop shortcut**;
5. when the setup finishes, leave **Launch DX Atlas Pro** ticked to start the program.

The program is installed in `C:\Program Files\Afreet\DxAtlasPro`, with a shortcut in the Start
menu. The setup also registers the COM interface that lets programs written for DX Atlas 2 work
with DX Atlas Pro; see the [Developer's Guide](https://ve3nea.github.io/DxAtlasPro/developers_guide/overview.html).

To install a new version, run its setup over the old one. Your settings are kept.

### If Windows blocks the setup

The setup program is not code-signed, so Windows warns about it as it warns about any new
program from a small developer. Find the message you see below.

<br><br>

#### Edge says the file "isn't commonly downloaded"

In the Downloads list, click **...** beside the file, then **Keep**:

![Edge Downloads list with the Keep command](../images/isnt-commonly-downloaded.png)

Edge then asks you to make sure you trust the file. Click the arrow on the **Delete** button
and choose **Keep anyway**:

![Edge dialog with the Keep anyway command under the Delete button](../images/keep-anyway.png)

<br><br>

#### "Windows protected your PC"

This message appears when you run the setup. Click **More info**:

![The Windows protected your PC message](../images/windows-protected-your-pc.png)

then click **Run anyway**:

![The Run anyway button](../images/run-anyway.png)

On some computers there is no **Run anyway** button after **More info**. Unblock the file as
described in the next section.

<br><br>

#### The setup does not start at all, or there is no Run anyway button

Right-click the downloaded file in File Explorer, choose **Properties**, tick **Unblock** at the
bottom of the **General** tab, click **OK**, and run the setup again. To find the file, press
**Ctrl+J** in your browser and click **Show in folder** beside it:

![The Unblock checkbox in the file Properties](../images/unblock.png)

If the **General** tab has no **Unblock** checkbox, or there is still no **Run anyway** button,
turn off the SmartScreen check while you install:

1. open **Windows Security** from the Start menu and click **App & browser control**:

   ![The Windows Security home page](../images/security-at-a-glance.png)

2. click **Reputation-based protection settings**:

   ![The App & browser control page of Windows Security](../images/reputation-based-protection-link.png)

3. turn **Check apps and files** off:

   ![The Check apps and files switch on the Reputation-based protection page](../images/check-apps-and-files.png)

4. run the setup;
5. when the installation has finished, turn **Check apps and files** back on.

If the switch is grayed out, the computer is managed by an employer or another organization, and
only whoever manages it can allow the setup to run.

<br><br>

#### Smart App Control blocked an app

Smart App Control, where it is on, blocks unsigned programs, and none of the steps above get
past it. Instead of "Windows protected your PC", the setup shows this message:

![The Smart App Control blocked an app message](../images/blocked-an-app.png)

You can see whether Smart App Control is on in Windows Security. Open it from the Start menu
and click **App & browser control**:

![The Windows Security home page](../images/security-at-a-glance.png)

then click **Smart App Control settings**:

![The App & browser control page of Windows Security](../images/app-and-browser-control.png)

To run the setup, set Smart App Control to **Off**. Windows does not let you turn it back on
later without resetting the computer:

![The Smart App Control settings page](../images/smart-app-control.png)

### Uninstalling

Uninstall DX Atlas Pro from **Settings > Apps > Installed apps** in Windows. Your settings are
not removed; they stay in `%APPDATA%\Afreet\Products\DxAtlasPro`, and you can delete that folder
by hand.

If DX Atlas is also installed on the computer, uninstalling DX Atlas Pro removes the COM
registration that the two programs share, so reinstall DX Atlas afterwards for the programs that
use its COM interface.

## Linux

The Linux version is a self-contained archive: it needs no installation and no .NET Runtime.

1. Unpack the archive to any folder, for example your home folder; it creates a `DxAtlasPro`
   folder there, so do not create one yourself:

   ```bash
   tar -xzf ~/Downloads/DxAtlasPro-v.X.Y-linux-x64.tar.gz -C ~
   ```

   Replace X.Y with the version number, and `~/Downloads` with the folder you downloaded the
   archive into if your browser saved it elsewhere;

2. run the program:

   ```bash
   ~/DxAtlasPro/DxAtlasPro
   ```

To install a new version, first delete the old `DxAtlasPro` folder, then unpack the new archive
as in step 1:

```bash
rm -rf ~/DxAtlasPro
```

Your settings are not in that folder, so they are kept: they are in
`~/.config/Afreet/Products/DxAtlasPro`. To uninstall, delete the program folder and, if you
do not need your settings any more, that folder too.
