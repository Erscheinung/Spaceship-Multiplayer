"""Bake postlands.webp and postlands-lights.webp from three original painted sheets.

python3 scripts/postlands-atlas.py elevations.png gardens.png cloud-sea.png
The input art is not fetched at build time. Built-in imagegen briefs:
* Orthographic anime Riviera wall elevations, 4x4 borderless swatches. Four
  shutter/Juliet windows, arcade, cafe, limewash, ashlar, pantiles, pink floor,
  walnut, vermilion, brass-framed neon cup/fish/blossom/envelope. No text.
* Transparent 2x2 cutouts of a sunlit pink cherry, umbrella pine, hanging
  wisteria and geranium window box in the same inked background-art style.
* Panoramic hand-painted anime cumulus sea seen from above, lavender shadows,
  pink-peach sunlit tops, towers left and right against clean cobalt.
"""
from pathlib import Path
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps

out = Path(__file__).resolve().parents[1] / 'static/textures'
houses, plants, sky = (Image.open(p).convert('RGBA') for p in sys.argv[1:])
unit = 160
atlas = Image.new('RGBA', (unit*8,)*2)
lights = Image.new('RGB', atlas.size)
def put(x, y, source, w=1, h=1, target=atlas):
    # Extruded gutters, also used by fractional-UV cuts of the larger tiles.
    img = source.resize((unit*w-8,unit*h-8),Image.Resampling.LANCZOS)
    padded = np.pad(np.asarray(img), ((4,4),(4,4),(0,0)),mode='edge')
    target.paste(Image.fromarray(padded),(x*unit,y*unit))

# Insets measured on the original 1254 square elevation sheet.
for j in range(16):
    x, y = j%4, j//4
    a,b = round(x*313.5),round(y*313.5)
    img = houses.crop((a+2,b+2,a+311,b+311))
    if j==9:
        # Cut the four original ceramic rows into a wider running bond.
        # Avoid a repeated checker and preserve the pools of painted sunlight.
        cut = Image.new('RGB',(640,640))
        bounds=[0,47,136,232,309]
        joins=[0,56,156,254,309]
        for row in range(8):
            offset = [-48,0,-86,-26][row%4]
            for col in range(9):
                v=(row+col//4)%3+1
                u=1+(col+row//3)%2
                chip = img.crop((joins[u],bounds[v],joins[u+1],bounds[v+1]))
                w=[88,100,84,96][(col+row)%4]
                cut.paste(chip.resize((w,80)),(offset,row*80))
                offset+=w
        pixels=np.asarray(cut,dtype=float)
        img=Image.fromarray(np.clip(pixels*.57+np.array([96,99,105]),0,255).astype('uint8'))
    put(x,y,img)
    glow = Image.new('RGB', img.size)
    pen = ImageDraw.Draw(glow)
    panes = [
        [(110,52,150,89),(162,52,200,89),(111,96,150,175),(161,96,200,175)],
        [(55,56,81,85),(89,56,116,85),(55,94,81,163),(89,94,116,163),(199,94,222,163),(231,94,255,163)],
        [(95,118,119,151),(125,118,151,151),(95,156,119,198),(125,156,151,198),(160,118,185,201),(192,118,211,201)],
        [(58,70,78,114),(83,70,103,114)],[(146,92,171,121)],
        [(52,96,93,165),(106,94,143,174),(163,94,194,160),(208,91,240,172)]
    ]
    if j < 6:
        for i, rect in enumerate(panes[j]):
            pen.rectangle(rect, fill=('#ffa03b' if i%3 else '#ffcc66') if j!=5 else '#ea8234')
        if j == 2: pen.pieslice((95,58,209,158),180,360,'#ffac45')
        glow = Image.blend(glow,glow.filter(ImageFilter.GaussianBlur(13)),.24)
        # The arcade and cafe lamps cast a small, local pool of amber light.
        # Keep this in the emissive mask so the painted wall remains unchanged
        # in daylight and the same shared material handles both shop fronts.
        if j in (4, 5):
            pool = Image.new('RGB', img.size)
            pool_pen = ImageDraw.Draw(pool)
            if j == 4:
                pool_pen.ellipse((111, 49, 201, 153), fill='#ff8b30')
                pool_pen.ellipse((139, 68, 174, 119), fill='#ffd06a')
            else:
                pool_pen.ellipse((128, 58, 231, 172), fill='#ff8530')
                pool_pen.ellipse((150, 79, 207, 144), fill='#ffc566')
            pool = pool.filter(ImageFilter.GaussianBlur(24))
            glow = Image.blend(glow, pool, .46)
    if j>=12:
        a = np.asarray(img.convert('RGB')).astype(float)
        a[:21]=a[-21:]=a[:,:21]=a[:,-21:]=0
        glow = Image.fromarray(np.clip((a-43)*1.35,0,255).astype('uint8'))
    put(x,y,glow,target=lights)

for i, rect in enumerate([(0,0,625,582),(626,0,1254,582),(0,584,606,1244),(567,621,1254,1244)]):
    leaf = plants.crop(rect)
    pix = np.array(leaf)
    yy,xx = np.indices(pix.shape[:2])
    if i==2: pix[(xx>564)&(yy>240),3]=0
    if i==3: pix[(xx<45)&(yy<184),3]=0
    put(4+i%2*2,i//2*2,Image.fromarray(pix),2,2)

pix = np.array(sky)
r,g,b = pix[:,:,:3].astype(float).transpose(2,0,1)
pix[:,:,3] = (255*np.clip((g-65)/69,0,1)).astype('uint8')
put(0,4,Image.fromarray(pix),6,4)
for x in (6,7): put(x,4,Image.new('RGB',(2,2),'white'))
put(7,4,Image.new('RGB',(2,2),'white'),target=lights)
iron = Image.new('RGBA',(320,320))
p = ImageDraw.Draw(iron)
for x in range(20,320,40):
    p.rectangle((x-3,0,x+3,320),'#302438')
    p.line((x-1,0,x-1,320),'#926451',2)
    p.ellipse((x-6,70,x+6,89),'#d59743')
for y in [0,55,290]:
    p.rectangle((0,y,320,y+12),'#342435')
    p.line((0,y,320,y),'#ecb966',4)
put(6,5,iron)
put(7,5,houses.crop((322,324,617,400)))
for x,stops in [(6,['#5d3427','#f7b84a','#fff5ab','#db9138','#ae6639','#ffe585','#492127']),
                (7,['#1f192a','#6e5360','#34283a','#241a26'])]:
    gradient = np.stack([np.interp(np.linspace(0,len(stops)-1,160),np.arange(len(stops)),
                        [bytes.fromhex(c[1:])[k] for c in stops]) for k in range(3)],axis=1)
    put(x,6,Image.fromarray(np.tile(gradient.astype('uint8')[None,:,:],(160,1,1))))
# Course inlay and a rose petal.
put(6,7,Image.new('RGB',(2,2),'#79eaff'))
put(6,7,Image.new('RGB',(2,2),'#31dbff'),target=lights)
# The last atlas cell is a fifth pictogram sign. It is deliberately painted
# here instead of imported as a separate sprite so every facade stays on the
# one shared atlas material.
ice=Image.new('RGB',(160,160),'#16172c')
ip=ImageDraw.Draw(ice)
ip.rounded_rectangle((5,5,155,155),radius=15,fill='#1b203f',outline='#ca8e45',width=5)
ip.rounded_rectangle((10,10,150,150),radius=11,outline='#f4c36b',width=2)
ip.ellipse((27,27,133,133),fill='#26204a')
for width,colour in [(15,'#a72558'),(8,'#ff5f96'),(3,'#ffd0df')]:
    ip.line([(51,82),(70,95),(92,95),(111,82)],fill=colour,width=width,joint='curve')
    ip.line([(51,82),(57,52),(77,35),(98,52),(111,82)],fill=colour,width=width,joint='curve')
    ip.line([(57,52),(77,35),(98,52)],fill=colour,width=width,joint='curve')
    ip.line([(51,82),(111,82)],fill=colour,width=width)
ip.polygon([(69,99),(91,99),(84,129),(76,129)],fill='#f4b249')
ip.line([(69,99),(76,129),(84,129),(91,99)],fill='#fff0b5',width=3)
ip.ellipse((69,126,91,142),fill='#f3a342')
ice_glow=Image.new('RGB',(160,160))
gp=ImageDraw.Draw(ice_glow)
gp.ellipse((42,25,119,112),fill='#f33e88')
gp.polygon([(67,97),(93,97),(84,136),(76,136)],fill='#ffb341')
ice_glow=ice_glow.filter(ImageFilter.GaussianBlur(11))
put(7,7,ice)
put(7,7,ice_glow,target=lights)
atlas.save(out/'postlands.webp', quality=92, method=6)
lights.resize((640,640),Image.Resampling.LANCZOS).save(out/'postlands-lights.webp',quality=95,method=6)
