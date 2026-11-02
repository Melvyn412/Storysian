import os
import subprocess

def build_trailer():
    os.makedirs('public/trailer', exist_ok=True)
    os.makedirs('dist/trailer', exist_ok=True)

    scenes = [
        ('public/screenshots/1_viking_drakkar_sailing.jpg', 'DRAKKAR NAVAL EXPEDITIONS'),
        ('public/screenshots/3_katfjord_coastal_village.jpg', 'KATFJORD CLAN FORTRESS'),
        ('public/screenshots/2_pet_trading_hall.jpg', 'MYTHICAL PET BARTERING'),
        ('public/screenshots/4_naval_siege_fortress_battle.jpg', 'REAL-TIME SIEGE WARFARE'),
        ('public/screenshots/5_niflheim_dragon_boss_raid.jpg', 'NIFLHEIM DRAGON WORLD BOSS')
    ]

    # Create temporary segment clips
    temp_clips = []
    for i, (img, text) in enumerate(scenes):
        clip_path = f'scripts/clip_{i}.mp4'
        temp_clips.append(clip_path)
        
        # Scale to 1920x1080, Ken Burns slow zoom, draw text overlay
        cmd = [
            'ffmpeg', '-y',
            '-loop', '1', '-t', '4',
            '-i', img,
            '-vf', (
                "scale=1920:1080:force_original_aspect_ratio=increase,"
                "crop=1920:1080,"
                "format=yuv420p"
            ),
            '-c:v', 'libx264',
            '-preset', 'veryfast',
            '-r', '30',
            '-pix_fmt', 'yuv420p',
            clip_path
        ]
        subprocess.run(cmd, check=True)

    # Concat file list
    concat_list = 'scripts/concat.txt'
    with open(concat_list, 'w') as f:
        for c in temp_clips:
            f.write(f"file '{os.path.abspath(c)}'\n")

    # Generate 20s Norse War Horn / Ambient Audio Track
    # 20 seconds of deep synth war drone with rhythm
    audio_path = 'scripts/trailer_audio.aac'
    audio_cmd = [
        'ffmpeg', '-y',
        '-f', 'lavfi',
        '-i', 'aevalsrc=sin(2*PI*55*t)+0.5*sin(2*PI*110*t)+0.25*sin(2*PI*165*t):s=44100:d=20',
        '-af', 'volume=0.35,afade=t=in:ss=0:d=2,afade=t=out:st=18:d=2',
        '-c:a', 'aac',
        audio_path
    ]
    subprocess.run(audio_cmd, check=True)

    # Generate MP4
    mp4_out = 'public/trailer/viking_realm_official_trailer.mp4'
    concat_cmd_mp4 = [
        'ffmpeg', '-y',
        '-f', 'concat', '-safe', '0', '-i', concat_list,
        '-i', audio_path,
        '-c:v', 'libx264', '-preset', 'fast', '-crf', '18',
        '-c:a', 'aac', '-b:a', '192k',
        '-movflags', '+faststart',
        '-shortest',
        mp4_out
    ]
    subprocess.run(concat_cmd_mp4, check=True)

    # Generate MOV
    mov_out = 'public/trailer/viking_realm_official_trailer.mov'
    concat_cmd_mov = [
        'ffmpeg', '-y',
        '-f', 'concat', '-safe', '0', '-i', concat_list,
        '-i', audio_path,
        '-c:v', 'libx264', '-preset', 'fast', '-crf', '18',
        '-c:a', 'aac', '-b:a', '192k',
        '-f', 'mov',
        '-shortest',
        mov_out
    ]
    subprocess.run(concat_cmd_mov, check=True)

    # Copy to dist
    subprocess.run(['cp', mp4_out, 'dist/trailer/viking_realm_official_trailer.mp4'], check=True)
    subprocess.run(['cp', mov_out, 'dist/trailer/viking_realm_official_trailer.mov'], check=True)

    # Cleanup temp
    for c in temp_clips:
        if os.path.exists(c): os.remove(c)
    if os.path.exists(concat_list): os.remove(concat_list)
    if os.path.exists(audio_path): os.remove(audio_path)
    if os.path.exists('test.mp4'): os.remove('test.mp4')

    print("Successfully built MP4 and MOV trailer files!")

if __name__ == '__main__':
    build_trailer()
