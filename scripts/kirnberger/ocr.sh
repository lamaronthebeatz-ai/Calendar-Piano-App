#!/bin/bash
# Run from a work folder holding k.pdf (the scan): renders each page at 300 dpi to hi/ and OCRs it (Fraktur) to txt/.
# Then: python3 cut.py (review boxes), python3 final.py (crops to out/ + kirnberger.json + boxes.json).
# $1 = page number
p=$(printf %03d $1)
[ -f txt/$p.txt ] && exit 0
pdftoppm -r 300 -gray -f $1 -l $1 k.pdf hi/q$p >/dev/null 2>&1
f=$(ls hi/q$p*.pgm | head -1)
OMP_THREAD_LIMIT=1 tesseract $f txt/$p -l frk txt tsv >/dev/null 2>&1
