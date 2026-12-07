#!/usr/bin/env python3
"""Convert an explicitly selected directory of Markdown/TXT notes to a Neuromap backup; no network or writes to source."""
import argparse, json, pathlib, hashlib, datetime, re, os
AREAS=['Meriva','HVAC','Aire y Confort','CESAR OS','Videojuegos','Personal']
def build(root, area):
    root=root.resolve(); notes=[]; omitted=0
    for folder, dirs, files in os.walk(root, followlinks=False):
        dirs[:]=sorted(d for d in dirs if not d.startswith('.') and d.lower() not in {'node_modules','vendor','venv','secrets','credentials','private','keys'} and not (pathlib.Path(folder)/d).is_symlink())
        for name in sorted(files):
            p=pathlib.Path(folder)/name
            if p.suffix.lower() not in {'.md','.txt'} or name.startswith('.') or any(x in name.lower() for x in ('password','secret','credential','token','contrase','clave','api_key')) or p.is_symlink(): continue
            try:
                if p.stat().st_size>100000 or len(notes)>=1000: omitted+=1; continue
                body=p.read_text(encoding='utf-8').strip()
            except (OSError,UnicodeError): omitted+=1; continue
            if not body: continue
            if len(body)>20000: omitted+=1; continue
            rel=p.relative_to(root).as_posix(); stamp=datetime.datetime.fromtimestamp(p.stat().st_mtime,datetime.timezone.utc).isoformat(); title=p.stem[:160]; ident=hashlib.sha256(rel.encode()).hexdigest()[:32]
            notes.append(dict(id=ident,title=title,area=area,body=body,type='Referencia',state='Activo',source=rel[:500],tags=['importado'],links=[],created=stamp,updated=stamp,due='',history=[],views=0))
    titles={}
    for n in notes: titles.setdefault(n['title'].casefold(),[]).append(n['id'])
    for n in notes:
        for title in re.findall(r'\[\[([^\]|#]+)',n['body']):
            ids=titles.get(title.strip().casefold(),[])
            if len(ids)==1 and ids[0]!=n['id'] and ids[0] not in n['links']: n['links'].append(ids[0])
    return dict(version=1,notes=notes,activity=[],pairs={},pairTimes={}),omitted
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('folder',type=pathlib.Path);p.add_argument('output',type=pathlib.Path);p.add_argument('--area',choices=AREAS,default='Personal');a=p.parse_args()
    if not a.folder.is_dir(): p.error('Carpeta inexistente')
    if a.output.exists(): p.error('El archivo de salida ya existe; no se sobrescribirá')
    db,skipped=build(a.folder,a.area)
    with a.output.open('x',encoding='utf-8') as f: json.dump(db,f,ensure_ascii=False,indent=2)
    print(f'{len(db["notes"])} notas; {skipped} omitidas por tamaño, lectura o límite. Revisa el JSON: puede contener datos privados. Importarlo reemplaza la base actual.')
