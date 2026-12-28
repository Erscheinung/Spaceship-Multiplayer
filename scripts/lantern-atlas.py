"""Pack the three original painted WebP sheets, row major. Run from the repo root.
Source prompts (built-in image generator, one call per sheet):
Original production texture sheet for an illustrated anime market in a fantastical Adriatic hill town with Japanese details. Gorgeous traditionally hand-painted cel-animation background illustration, thin, confident dark warm sepia ink contour and internal lines, gouache watercolor pigment, fine faceted shadows, faded warm ivory plaster, dusty pink and slate blues, vermilion lacquer accents, high material definition, painted sunlight. NO text, letters, numbers, people, perspective, horizon, margins, labels, dividers or whitespace between cells. Precisely square canvas filled edge to edge with THREE equal columns by THREE equal rows, nine equally sized SQUARE TEXELS, hard cuts on exact thirds. Each cell is a completely separate flat ORTHOGRAPHIC FRONT ELEVATION texture, no perspective. Every square is an entire wall panel from edge to edge, centered, seamless architectural game textures. Doors and windows occupy most of each panel. Glazing is reflective blue-grey so that I can light it later. Read left to right. TOP row: [1] ivory limestone palazzo wall with two tall arched windows with fine mullions, limestone hood moldings and sills, [2] old amber oak timber frame Japanese shop house plaster with broad lattice shoji glass windows, deep indigo apron, [3] cream plaster wall with red-brown shutters around open double French windows and overflowing pink flower box. MIDDLE row: [4] open shop full of jars, merchandise, shelves with warm golden interior, wooden pillars, half-height counter, [5] ornate blue-green iron and glass grand station arch window set in stone with amber transom and door, [6] classical fluted warm pale plaster pilasters around a triple arcade of slender arched blue windows. BOTTOM row: [7] richly detailed wooden balcony railings with cut-out posts and wood beams, dark recess behind, [8] SIDE of a beautiful vintage red and cream streetcar with four adjacent brass framed windows, red base board and gold pinstripes, no wheels, no sky, [9] front of red streetcar with round headlamp, double front windshield, gold trim, no wheels or sky.

Original production texture sheet for an illustrated anime market in a fantastical Adriatic hill town with Japanese details. Gorgeous traditionally hand-painted cel-animation background illustration, thin, confident dark warm sepia ink contour and internal lines, gouache watercolor pigment, fine faceted shadows, faded warm ivory plaster, dusty pink and slate blues, vermilion lacquer accents, high material definition, painted sunlight. NO text, letters, numbers, people, perspective, horizon, margins, labels, dividers or whitespace between cells. Precisely square canvas filled edge to edge with THREE equal columns by THREE equal rows, nine equally sized SQUARE TEXELS, hard cuts on exact thirds. Each cell is a completely separate flat ORTHOGRAPHIC FRONT ELEVATION texture, no perspective. Entire sheet is flat material swatches edge to edge, not objects. Each square has high resolution hand drawn surface details and is tileable, with no borders. TOP ROW: [1] overhead view pale pinkish ivory limestone flagstones market paving, just 8 offset rows of broad rectangular stones, delicate fine brown mortar and bright beveled edge highlights, small chipped corners and watercolor variation, [2] warm cream ashlar wall blocks in 6 rows, with fine inked joints, [3] aged ivory plaster, delicate cracks and pale golden stains. MIDDLE ROW: [4] Japanese overlapping curved terracotta tiled roof, vermilion faded to dusty rose and little highlights, tiles facing down, [5] blue grey slate fishscale shingle roof, [6] chestnut wood horizontal planks and nails, thin grain, deep walnut seams. BOTTOM ROW: [7] red and ivory alternating vertically striped linen awning cloth, fine folds and seams, [8] warm offwhite stretched cotton sailcloth with vertical folds and seams, [9] patinated dark teal green copper panels with raised vertical gold seams, rivets and sun glints.

Original production texture sheet for an illustrated anime market in a fantastical Adriatic hill town with Japanese details. Gorgeous traditionally hand-painted cel-animation background illustration, thin, confident dark warm sepia ink contour and internal lines, gouache watercolor pigment, fine faceted shadows, faded warm ivory plaster, dusty pink and slate blues, vermilion lacquer accents, high material definition, painted sunlight. NO text, letters, numbers, people, perspective, horizon, margins, labels, dividers or whitespace between cells. Precisely square canvas filled edge to edge with THREE equal columns by THREE equal rows, nine equally sized SQUARE TEXELS, hard cuts on exact thirds. Each cell is a completely separate flat ORTHOGRAPHIC FRONT ELEVATION texture, no perspective. Sprite cutout sheet: each isolated object entirely within its cell against completely flat saturated chroma green #00ff00 solid background for easy keying, never overlap cells, no shadows cast onto green, centered objects as large as possible. TOP ROW: [1] luminous scarlet ribbed cylindrical paper lantern with gold trim and small tassel, [2] golden glowing amber glass coach lamp with ornamental bronze cap and finial, [3] full round cream and gold brass clock face with radial tick marks and two hands, no numerals. MIDDLE ROW: [4] bushy leafy crown of a sunlit linden tree, dense clumps of painterly olive, ochre and forest green leaves, no trunk, [5] long planter overflowing with cascading green vines and little ivory and rose blossoms, [6] fluffy billowing cumulus cloud in white and lavender blue, wide isolated formation. BOTTOM ROW: [7] market counter, abundant heaping piles of oranges apples purple grapes in wooden crates on wooden table with burgundy cloth, [8] gilded cutout painted enamel hanging shop sign in the shape of a teapot in gold and turquoise with curling steam, [9] red and gold koi carp fish shaped painted hanging shop sign with exquisite decorative scales seen in profile.
"""
from pathlib import Path
from PIL import Image, ImageDraw
import numpy as np

ROOT = Path('static/textures')
SIZE = 240
PAD = 5
out = Image.new('RGBA', (SIZE*6, SIZE*6))
def pack(idx, cell):
    cell = cell.convert('RGBA').resize((SIZE-2*PAD,)*2, Image.Resampling.LANCZOS)
    rgba = np.pad(np.array(cell), ((PAD,PAD),(PAD,PAD),(0,0)), mode='edge')
    out.paste(Image.fromarray(rgba), (SIZE*(idx%6), SIZE*(idx//6)))

for k, name in enumerate(('walls','materials','objects')):
    sheet = Image.open(Path('art/lantern')/(name+'.webp')).convert('RGB')
    for i in range(9):
        x, y = i%3*418, i//3*418
        crop = sheet.crop((x+3,y+3,x+415,y+415))
        if k==2:
            rgb = np.array(crop).astype(float)
            r,g,b = rgb.transpose(2,0,1)
            mask = np.clip((g-np.maximum(r,b)-42)/70,0,1)
            rgb[:,:,1] = np.minimum(g,np.maximum(r,b)+28)
            crop = Image.fromarray(np.dstack([rgb,255*(1-mask)]).astype('uint8'))
            crop = crop.crop(crop.getbbox())
            if i==5:
                # Cloud banks taper at the card edges, even at the low mips.
                yy,xx=np.mgrid[:crop.height,:crop.width]
                edge=np.minimum(np.minimum(xx,crop.width-xx),np.minimum(yy,crop.height-yy))
                alpha=np.array(crop.getchannel('A'))
                alpha[edge<7+5*np.cos(yy*.11)]=0
                crop.putalpha(Image.fromarray(alpha))
        if k==1 and i==0:
            # Re-lay courses from the actual hand-painted joints. Vary the
            # bond and the row length without reversing a single stone.
            cuts=(0,51,102,156,209,262,317,371,417)
            tile=Image.new('RGB',(1080,900))
            rows=(4,1,5,7,2,3,0,6,2,5,4,6,7,0,3,6,1,0)
            for row,idx in enumerate(rows):
                rowImage=Image.new('RGB',(1080,50))
                x=-(33+109*row)%257-257
                for segment in range(5):
                    j=(idx+segment*3)%8
                    band=sheet.crop((3,cuts[j],415,cuts[j+1]))
                    w=351+(row*37+segment*23)%73
                    # Cut each join along a mortar line.
                    ink=np.array(band.convert('L'))[9:-9,21:-21].mean(axis=0)
                    seam=21+int(np.argmin(ink))
                    band=Image.fromarray(np.roll(np.array(band),-seam,axis=1))
                    rowImage.paste(band.resize((w,50),Image.Resampling.LANCZOS),(x,0))
                    x+=w
                tile.paste(rowImage,(0,50*row))
            # Worn pale edging with an inset iron groove on both sides.
            # The rails live in the albedo, exactly flush even on tight banks.
            rgb=np.array(tile).astype(float)
            for x in (166,914):
                rgb[:,x-9:x+9]=rgb[:,x-9:x+9]*.76+[43,43,41]
                rgb[:,x-4:x+1]=rgb[:,x-4:x+1]*.43+[20,22,29]
                rgb[:,x+1:x+4]=rgb[:,x+1:x+4]*.65+[70,64,53]
            tile=Image.fromarray(np.clip(rgb,0,255).astype('uint8'))
            crop=tile.crop((88,0,627,600))
        pack(k*9+i,crop)

for i in [27,28]: pack(i,Image.new('RGB',(1,1),'white'))
def line(p,w,col):
    draw.line(p,fill='#352a31',width=w+5)
    draw.line(p,fill=col,width=w)
    draw.line([(x,y-2) for x,y in p],fill='#c39967',width=2)

for i in range(29,35):
    im=Image.new('RGBA',(480,480))
    draw=ImageDraw.Draw(im)
    if i==29:
        for x in (0,240):
            line([(x,450),(x+240,30)],22,'#386065')
            line([(x,30),(x+240,450)],22,'#386065')
        for y in [25,455]: line([(0,y),(480,y)],36,'#36474f')
    if i==30:
        for x in range(0,480,80):
            draw.rounded_rectangle((x,-70,x+80,460),40,'#fff4da','#533843',5)
            draw.arc((x+6,333,x+74,425),0,180,'#bf6b46',7)
    if i==31:
        for x in range(0,490,60):
            line([(x,45),(x,455)],9,'#31505a')
            draw.ellipse([x-14,64,x+14,91],fill='#d9a465')
        for y in (25,135,450): line([(0,y),(480,y)],19,'#384351')
    if i==32:
        draw.rectangle((0,0,480,480),'#433f4c')
        for y in range(0,480,24): line([(0,y),(480,y)],7,'#736355')
        for x in (12,468): line([(x,0),(x,480)],13,'#645254')
    if i==33:
        draw.rectangle((0,0,480,480),'#a5b8cf')
        for y in [5,35,87,312,324,458]: line([(0,y),(480,y)],12,'#abbccc')
        for x in range(0,480,40):
            draw.rectangle((x+4,111,x+36,194),'#ffce6b')
            draw.rectangle((x,370,x+28,410),'#627388')
    if i==34:
        # Low-frequency dust and point stars, blended into a strip in the sky.
        rng=np.random.default_rng(413)
        v=np.zeros((480,480))
        for scale in (8,16,32,64,128):
            a=Image.fromarray(rng.random((scale,scale)).astype('float32'))
            v+=np.array(a.resize((480,480),Image.Resampling.BICUBIC))*(8/scale)**.38
        g=np.exp(-((np.arange(480)[:,None]-240)/104)**2)
        field=np.clip(75*(v-.65)**2*g,0,255).astype('uint8')
        im=Image.fromarray(np.stack([field//3,field,field],axis=2))
        draw=ImageDraw.Draw(im)
        for x,y in rng.integers(480,size=(1700,2)):
            l=int(rng.uniform(45,256)*min(y/32,(480-y)/32,1))
            draw.point((int(x),int(y)),(l,l,l))
    pack(i,im)
pack(35, tile)
for idx in range(36):
    x,y=(idx%6)*SIZE,(idx//6)*SIZE
    assert out.crop((x,y,x+SIZE,y+SIZE)).getbbox(), f'Missing atlas cell {idx}'
out.save(ROOT/'lantern.build.webp',quality=92,method=6)
(ROOT/'lantern.build.webp').replace(ROOT/'lantern.webp')
