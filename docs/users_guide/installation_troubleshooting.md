# Installation Troubleshooting

The DX Atlas Pro setup program is a relatively new application, so Windows warns about it as it
warns about any new program from a small developer. If you followed the steps in
[Installation](installation.md) and Windows still blocks the setup, find the message you see below.

<br><br>

## Edge says the file "isn't commonly downloaded"

If the setup program was downloaded with Edge rather than Chrome or Firefox, Edge may report that
the file isn't commonly downloaded. To keep the file, click **...** beside it in the Downloads
list, then **Keep**:

![Edge Downloads list with the Keep command](../images/isnt-commonly-downloaded.png)

Edge then asks you to make sure you trust the file. Click the arrow on the **Delete** button
and choose **Keep anyway**:

![Edge dialog with the Keep anyway command under the Delete button](../images/keep-anyway.png)

<br><br>

## "Windows protected your PC"

If **Unblock** was not ticked in the file's Properties before the setup was run, Windows may show
this message when the setup starts. Click **More info**:

![The Windows protected your PC message](../images/windows-protected-your-pc.png)

then click **Run anyway**:

![The Run anyway button](../images/run-anyway.png)

On some computers there is no **Run anyway** button after **More info**. Unblock the file as
described in the next section.

<br><br>

## The setup does not start at all, or there is no Run anyway button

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

## Smart App Control blocked an app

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
