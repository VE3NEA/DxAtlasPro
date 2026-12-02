# VUCC Grid Squares

![Grid squares](../images/gallery/grid-squares.png)

**VUCC Grid Squares** in the **Amateur Radio** menu draws the Maidenhead locator grid, used by the
ARRL's VHF/UHF Century Club award and by VHF contesters:

- at a world view, the 324 fields, 20 by 10 degrees, labelled **AA** to **RR**;
- zoomed in, the 32,400 squares, 2 by 1 degrees, labelled with their four characters, such as
  **FN03**.

The grid is drawn by the program as you zoom, so it is sharp at every scale.

## In the Lists Panel

The **VUCC** layer of the [Lists Panel](lists_panel.md) keeps lists of the fields and squares you
have worked or confirmed. Unlike the other layers, it has no fixed set of rows: its rows are the
fields of the selected list, with their squares under them, and the map paints them, the squares
darker than their fields.

To fill a VUCC list:

- import it from an ADIF log, or from the worked and confirmed squares files of the old DX Atlas;
  see [Importing Logs and Lists](import.md);
- or, with the VUCC layer and a list selected in the Lists panel, turn on **VUCC Grid Squares** on the map,
  right-click a square's label, and pick the **VUCC** item of the menu, which names the
  list and the square. It adds the square, and its field, to the list, or removes the square when it
  is already there.

The status bar always shows the 6-character locator of the point under the mouse; see
[Status Bar](status_bar.md).
