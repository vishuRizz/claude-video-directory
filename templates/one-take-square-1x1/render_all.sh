#!/bin/bash
set -e
rm -rf frames; mkdir frames
node render60.mjs film.html frames 0 449 60 & node render60.mjs film.html frames 450 899 60 & node render60.mjs film.html frames 900 1349 60 & node render60.mjs film.html frames 1350 1799 60 & wait
ls frames | wc -l
ffmpeg -y -loglevel error -framerate 60 -i frames/f%04d.jpg -c:v libx264 -crf 17 -preset slow -pix_fmt yuv420p out/picture.mp4
ffmpeg -y -loglevel error -i out/picture.mp4 -i audio/final.wav -c:v copy -c:a aac -b:a 256k -shortest out/Goorderly_launch_1x1.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate:format=duration -of csv=p=0 out/Goorderly_launch_1x1.mp4
echo DONE
