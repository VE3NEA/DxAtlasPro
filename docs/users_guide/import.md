# Importing Logs and Lists

The **File > Import** menu fills the lists of the [Lists Panel](lists_panel.md) from files, so you
do not have to tick the items of your [award lists](award_tracking.md) by hand:

- **ADIF...** - award lists from your log;
- **Pin List...** - a pin list of the old DX Atlas;
- **WKD/CFM...** - the worked and confirmed grid squares of the old DX Atlas.

An import that would write a list over an existing one of the same name asks you first.

## ADIF

Pick an ADIF file (`.adi` or `.adif`) exported from your logging program. The **Import ADIF**
dialog shows how many QSOs were read, and creates one list each time you press **Import**:

1. **Layer** - the award layer of the list. Only the layers your log gives entities to are offered;
2. **Band** - **Any**, a band of your log, or **Satellite** for the QSOs made via satellite;
3. **Mode** - **Any**, a mode group (**CW**, **Phone** or **Digital**), or a single mode of your
   log;
4. **Status** - what the list holds; each choice shows how many items it would put in the list:
   - **WKD** - worked, not confirmed;
   - **CFM** - confirmed;
   - **WKD+CFM** - worked, confirmed or not;
   - **Needed** - the items of the layer that you have not worked; not on the VUCC layer;
5. **List name** - the dialog suggests one from your choices, such as `6 m CW CFM`, and notes
   **exists** when the layer already has a list of that name.

Press **Import** to write the list. The dialog stays open, so you can create the next list, for
example the confirmed ones after the worked ones; press **Close** when you are done.

The QSOs go to the layers by these ADIF fields:

| Layer | ADIF field |
|-------|------------|
| DXCC entities, DXCC deleted entities | `DXCC` |
| CQ zones | `CQZ` |
| ITU zones (RSGB) | `ITUZ` |
| WAS | `STATE`, for QSOs with the USA, Alaska and Hawaii |
| ARRL/RAC sections | `ARRL_SECT` |
| IOTA groups | `IOTA` |
| WAP Antarctic bases | a field named WAP or WADA, or a user-defined field holding WAP references |
| FFMA grid squares | `GRIDSQUARE` or `VUCC_GRIDS`, 6 m QSOs only |
| VUCC | `GRIDSQUARE` or `VUCC_GRIDS`, 6 m and up except 4 m, and satellite QSOs |

A QSO is confirmed when its `QSL_RCVD` or `LOTW_QSL_RCVD` field is `Y`; for IOTA, which does not
accept LoTW, only `QSL_RCVD` counts. A QSO whose `DXCC` code is that of a deleted entity goes to the
**DXCC deleted entities** layer.

The values that match no item, such as a misspelt state, are skipped and listed in the program's
log, in the **Logs** subfolder of the folder that **Help > Data Folder...** opens.

## Pin List

Pick a pin list file (`.lst`) of the old DX Atlas, and type a name for the list; the file's name is
suggested. The pins, with their colours and texts, are written to a list of the **Pins** layer. See
[Pins](pins.md).

## WKD/CFM

Pick either of the old DX Atlas's squares files: the worked squares (`.wkd`) and the confirmed
squares (`.cfm`) of the same name are read together. The dialog shows how many squares each holds;
name the **Worked** and the **Confirmed** lists, and press **Import** to write them to the
**VUCC** layer. Leave a name empty to skip that list. See [VUCC Grid Squares](vucc_grid.md).
