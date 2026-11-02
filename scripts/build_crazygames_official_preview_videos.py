import os
import subprocess

def generate_silent_preview_videos():
    os.makedirs('public/crazygames', exist_ok=True)
    os.makedirs('dist/crazygames', exist_ok=True)

    # 5 scenes for 16 seconds total (3.2 seconds each)
    # Scene 1 is always the matching cover image for seamless hover transition
    
    # -------------------------------------------------------------
    # 1. LANDSCAPE PREVIEW VIDEO (16:9 - 1920x1080 - SILENT - 16s)
    # -------------------------------------------------------------
    landscape_images = [
        'public/crazygames/crazygames_landscape_16_9_1920x1080.jpg', # Opening frame = static cover
        'public/screenshots/3_katfjord_coastal_village.jpg',
        'public/screenshots/2_pet_trading_hall.jpg',
        'public/screenshots/4_naval_siege_fortress_battle.jpg',
        'public/screenshots/5_niflheim_dragon_boss_raid.jpg'
    ]
    
    landscape_clips = []
    for i, img in enumerate(landscape_images):
        clip = f'scripts/land_clip_{i}.mp4'
        landscape_clips.append(clip)
        cmd = [
            'ffmpeg', '-y',
            '-loop', '1', '-t', '3.2',
            '-i', img,
            '-vf', 'scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,format=yuv420p',
            '-c:v', 'libx264', '-profile:v', 'main', '-level', '4.0', '-preset', 'veryfast',
            '-r', '30', '-pix_fmt', 'yuv420p',
            '-an', # STRICTLY NO AUDIO
            clip
        ]
        subprocess.run(cmd, check=True)

    concat_land = 'scripts/concat_land.txt'
    with open(concat_land, 'w') as f:
        for c in landscape_clips:
            f.write(f"file '{os.path.abspath(c)}'\n")

    out_land = 'public/crazygames/crazygames_preview_landscape_16_9.mp4'
    subprocess.run([
        'ffmpeg', '-y',
        '-f', 'concat', '-safe', '0', '-i', concat_land,
        '-c:v', 'libx264', '-profile:v', 'main', '-level', '4.0', '-crf', '19',
        '-pix_fmt', 'yuv420p',
        '-movflags', '+faststart',
        '-an', # STRICTLY NO AUDIO
        out_land
    ], check=True)
    print("Created Landscape Preview Video:", out_land)

    # -------------------------------------------------------------
    # 2. PORTRAIT PREVIEW VIDEO (2:3 - 800x1200 - SILENT - 16s)
    # -------------------------------------------------------------
    portrait_images = [
        'public/crazygames/crazygames_portrait_2_3_800x1200.jpg', # Opening frame = static portrait cover
        'public/screenshots/5_niflheim_dragon_boss_raid.jpg',
        'public/screenshots/1_viking_drakkar_sailing.jpg',
        'public/screenshots/4_naval_siege_fortress_battle.jpg',
        'public/screenshots/3_katfjord_coastal_village.jpg'
    ]

    portrait_clips = []
    for i, img in enumerate(portrait_images):
        clip = f'scripts/port_clip_{i}.mp4'
        portrait_clips.append(clip)
        cmd = [
            'ffmpeg', '-y',
            '-loop', '1', '-t', '3.2',
            '-i', img,
            '-vf', 'scale=800:1200:force_original_aspect_ratio=increase,crop=800:1200,format=yuv420p',
            '-c:v', 'libx264', '-profile:v', 'main', '-level', '4.0', '-preset', 'veryfast',
            '-r', '30', '-pix_fmt', 'yuv420p',
            '-an', # STRICTLY NO AUDIO
            clip
        ]
        subprocess.run(cmd, check=True)

    concat_port = 'scripts/concat_port.txt'
    with open(concat_port, 'w') as f:
        for c in portrait_clips:
            f.write(f"file '{os.path.abspath(c)}'\n")

    out_port = 'public/crazygames/crazygames_preview_portrait_2_3.mp4'
    subprocess.run([
        'ffmpeg', '-y',
        '-f', 'concat', '-safe', '0', '-i', concat_port,
        '-c:v', 'libx264', '-profile:v', 'main', '-level', '4.0', '-crf', '19',
        '-pix_fmt', 'yuv420p',
        '-movflags', '+faststart',
        '-an', # STRICTLY NO AUDIO
        out_port
    ], check=True)
    print("Created Portrait Preview Video:", out_port)

    # Also high-res 1080x1620 (1080p 2:3) version
    out_port_1080 = 'public/crazygames/crazygames_preview_portrait_1080x1620.mp4'
    subprocess.run([
        'ffmpeg', '-y',
        '-i', out_port,
        '-vf', 'scale=1080:1620',
        '-c:v', 'libx264', '-profile:v', 'main', '-level', '4.0', '-crf', '19',
        '-pix_fmt', 'yuv420p',
        '-movflags', '+faststart',
        '-an',
        out_port_1080
    ], check=True)

    # -------------------------------------------------------------
    # 3. SQUARE PREVIEW VIDEO (1:1 - 800x800 - SILENT - 16s)
    # -------------------------------------------------------------
    square_images = [
        'public/crazygames/crazygames_square_1_1_800x800.jpg', # Opening frame = static square cover
        'public/screenshots/5_niflheim_dragon_boss_raid.jpg',
        'public/screenshots/2_pet_trading_hall.jpg',
        'public/screenshots/1_viking_drakkar_sailing.jpg',
        'public/screenshots/3_katfjord_coastal_village.jpg'
    ]

    square_clips = []
    for i, img in enumerate(square_images):
        clip = f'scripts/sq_clip_{i}.mp4'
        square_clips.append(clip)
        cmd = [
            'ffmpeg', '-y',
            '-loop', '1', '-t', '3.2',
            '-i', img,
            '-vf', 'scale=800:800:force_original_aspect_ratio=increase,crop=800:800,format=yuv420p',
            '-c:v', 'libx264', '-profile:v', 'main', '-level', '4.0', '-preset', 'veryfast',
            '-r', '30', '-pix_fmt', 'yuv420p',
            '-an', # STRICTLY NO AUDIO
            clip
        ]
        subprocess.run(cmd, check=True)

    concat_sq = 'scripts/concat_sq.txt'
    with open(concat_sq, 'w') as f:
        for c in square_clips:
            f.write(f"file '{os.path.abspath(c)}'\n")

    out_sq = 'public/crazygames/crazygames_preview_square_1_1.mp4'
    subprocess.run([
        'ffmpeg', '-y',
        '-f', 'concat', '-safe', '0', '-i', concat_sq,
        '-c:v', 'libx264', '-profile:v', 'main', '-level', '4.0', '-crf', '19',
        '-pix_fmt', 'yuv420p',
        '-movflags', '+faststart',
        '-an', # STRICTLY NO AUDIO
        out_sq
    ], check=True)
    print("Created Square Preview Video:", out_sq)

    # Copy all to dist/crazygames
    subprocess.run(['cp', '-r', 'public/crazygames', 'dist/'], check=True)

    # Cleanup temp clips
    for c in landscape_clips + portrait_clips + square_clips:
        if os.path.exists(c): os.remove(c)
    for txt in [concat_land, concat_port, concat_sq]:
        if os.path.exists(txt): os.remove(txt)

    print("Successfully built all official CrazyGames preview videos!")

if __name__ == '__main__':
    generate_silent_preview_videos()
