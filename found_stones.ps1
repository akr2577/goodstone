# Simple approach: manually add id field to each entry

$found_ids = @(
    "Amazonite",    # 2
    "Amethyst",     # 3
    "Apatite",      # 5
    "Aquamarine",   # 6
    "Aventurine",   # 7
    "Bloodstone",   # 10
    "Blue Lace Agate",  # 11
    "Carnelian",    # 12
    "Celestite",    # 13
    "Charoite",     # 14
    "Chrysocolla",  # 15
    "Citrine",      # 16
    "Fluorite",     # 18
    "Garnet",       # 19
    "Hematite",     # 23
    "Iolite",       # 25
    "Jade",         # 26
    "Jasper",       # 27
    "Kunzite",      # 29
    "Kyanite",      # 30
    "Labradorite",  # 31
    "Lapis Lazuli", # 32
    "Larimar",      # 33
    "Lepidolite",   # 34
    "Malachite",    # 35
    "Moonstone",    # 36
    "Morganite",    # 37
    "Obsidian",     # 39
    "Opal",         # 40
    "Pietersite",   # 42
    "Prehnite",     # 43
    "Pyrite",       # 44
    "Red Jasper",   # 45
    "Rhodochrosite",# 46
    "Rhodonite",    # 47
    "Selenite",     # 51
    "Serpentine",   # 52
    "Smoky Quartz", # 53
    "Sodalite",     # 54
    "Sugilite",     # 55
    "Sunstone",     # 56
    "Tanzanite",    # 57
    "Turquoise",    # 62
    "Unakite",      # 63
    "Variscite",    # 64
    "Zircon"        # 65
)

Write-Host "Total found: $($found_ids.Count)"
Write-Host ""
Write-Host "Expected from analysis: 46 entries"
Write-Host "Actual count: $($found_ids.Count)"
