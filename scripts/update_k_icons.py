import os, glob

f_path = 'M10 7L18 7L17.2 9.5H12.8L12.2 11.5H16L15.2 14H11.5L10.5 17H7.5L10 7Z'
k_group = (
    'M7 6.5C8.8 5.6 12.3 5.6 14.1 6.5L15.5 3.5L12.9 5.2L10.8 2.8L8.7 5.2L6.1 3.5Z" fill="#FFC800"/>'
    '<circle cx="6.1" cy="3.1" r="0.7" fill="#FFC800"/>'
    '<circle cx="10.8" cy="2.1" r="0.8" fill="#FFC800"/>'
    '<circle cx="15.5" cy="3.1" r="0.7" fill="#FFC800"/>'
    '<polygon points="7,7.2 9.8,7 7.2,18 4.4,18" fill="#FFFFFF"/>'
    '<polygon points="9,10.5 17,6.8 12.3,12" fill="#FFFFFF"/>'
    '<polygon points="10.4,11 16.8,18 12.3,18 8.5,13.6" fill="#FFFFFF"/>'
    '<path d="M16.5 9.5 L20.2 12 L16.5 14.5 Z'
)

count = 0
for folder in ['src/assets/app-icons', 'src-tauri/icons/app-icons/source']:
    for filepath in glob.glob(os.path.join(folder, '*.svg')):
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        if f_path in content:
            content = content.replace(f_path, k_group)
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            count += 1

print(f"Successfully updated {count} app-icon SVG files from 'F' to KingTube 'K' Mahkota!")
