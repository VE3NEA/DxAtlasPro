# Installation

Download the setup program for Windows, or the archive for Linux, from the
[Download](https://ve3nea.github.io/DxAtlasPro/download.html) page. Check the [System Requirements](system_requirements.md) first.

## Windows

1. Download the setup program with **Chrome** or **Firefox**. Do not use Edge or Safari: they
   make installation more difficult;
2. when the download has finished, click the folder picture beside the file in the browser's
   downloads list to open its folder in File Explorer:

   ![The browser's downloads list with the folder picture](../images/download-folder.png)

3. right-click the downloaded file, choose **Properties**, tick **Unblock** at the bottom of the
   **General** tab and click **OK**:

   ![The Unblock checkbox in the file Properties](../images/unblock.png)

4. run the setup program and follow the on-screen instructions;
5. when the setup finishes, leave **Launch DX Atlas Pro** ticked to start the program.

If Windows still blocks the setup, see [Installation Troubleshooting](installation_troubleshooting.md).

The program is installed in `C:\Program Files\Afreet\DxAtlasPro`, with a shortcut in the Start
menu. The setup also registers the COM interface that lets programs written for DX Atlas 2 work
with DX Atlas Pro; see the [Developer's Guide](https://ve3nea.github.io/DxAtlasPro/developers_guide/overview.html).

To install a new version, run its setup over the old one. Your settings are kept.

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
