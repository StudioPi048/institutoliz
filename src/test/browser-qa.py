import asyncio,json
from pathlib import Path
from playwright.async_api import async_playwright,expect
ROOT=Path('/tmp/browser/liz-qa'); SHOTS=ROOT/'screenshots';SHOTS.mkdir(exist_ok=True)
expect.set_options(timeout=15000)
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch(headless=True)
  measurements=[]
  for w,h in [(390,844),(1440,1800),(320,640),(768,1800)]:
   context=await browser.new_context(viewport={'width':w,'height':h});page=await context.new_page();errors=[];bad=[];requests=[]
   page.on('pageerror',lambda e:errors.append(str(e)))
   page.on('console',lambda m: errors.append(m.text) if m.type=='error' else None)
   page.on('response',lambda r:bad.append([r.status,r.url]) if r.status>=400 else None)
   page.on('request',lambda r:requests.append(r.url))
   try:
    await page.goto('http://localhost:8080',wait_until='domcontentloaded')
    await expect(page.get_by_role('link',name='Encontrar meu caminho',exact=True)).to_be_visible()
    hero=page.get_by_role('img',name='Letícia Kuchockowolec Baccin, fundadora do Instituto Liz',exact=True).filter(visible=True)
    hero=page.locator('#top').get_by_role('img',name='Letícia Kuchockowolec Baccin, fundadora do Instituto Liz',exact=True)
    await expect(hero).to_have_js_property('complete',True)
    assert await hero.evaluate('(i)=>i.naturalWidth')>0
    await page.screenshot(path=str(SHOTS/f'abertura-{w}.png'),animations='disabled')
    metrics=await page.evaluate('''()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,header:document.querySelector('header').getBoundingClientRect().height,actions:[...document.querySelectorAll('.liz-hero-actions a')].map(a=>({text:a.textContent.trim(),bottom:a.getBoundingClientRect().bottom})),heroImage:document.querySelector('#top img').currentSrc})''')
    assert metrics['scrollWidth']<=w,metrics
    if w==390: assert metrics['header']<=70 and metrics['actions'][1]['bottom']<=844,metrics
    if w==320: assert metrics['actions'][0]['bottom']<=640,metrics
    measurements.append(metrics)
    await page.get_by_role('link',name='Encontrar meu caminho',exact=True).click()
    await expect(page.get_by_role('heading',name='Escolha por onde começar',exact=True)).to_be_visible()
    # All historical destinations are collected across active stages, not hidden panels.
    hrefs=set(await page.locator('a[href]').evaluate_all('(a)=>a.map(x=>x.getAttribute("href"))'))
    for name,slug in [('A Semente','semente'),('O Broto','broto'),('A Árvore','arvore'),('A Floresta','floresta')]:
     await page.get_by_role('tab',name=name,exact=True).click()
     await expect(page.get_by_role('tab',name=name,exact=True)).to_have_attribute('aria-selected','true')
     await expect(page.get_by_role('tabpanel')).to_be_visible()
     hrefs.update(await page.locator('a[href]').evaluate_all('(a)=>a.map(x=>x.getAttribute("href"))'))
     assert page.url.endswith('#jornada-'+slug)
    await page.go_back()
    await expect(page.get_by_role('tab',name='A Árvore',exact=True)).to_have_attribute('aria-selected','true')
    await page.get_by_role('tab',name='A Árvore',exact=True).focus()
    await page.keyboard.press('Home')
    await expect(page.get_by_role('tab',name='A Semente',exact=True)).to_be_focused()
    await page.keyboard.press('ArrowRight')
    await expect(page.get_by_role('tab',name='O Broto',exact=True)).to_be_focused()
    await expect(page.get_by_role('tabpanel').get_by_role('link',name='Consultar formulário da turma',exact=False)).to_be_visible()
    if w in [390,1440]: await page.get_by_role('tabpanel').screenshot(path=str(SHOTS/f'jornada-broto-{w}.png'),animations='disabled')
    if w==390:
     await page.get_by_role('button',name='Abrir menu',exact=True).click()
     await expect(page.get_by_role('dialog',name='Navegação',exact=True)).to_be_visible()
     await expect(page.get_by_role('dialog',name='Navegação',exact=True).get_by_role('link',name='Editora Liz',exact=True)).to_be_visible()
     await page.get_by_role('dialog',name='Navegação',exact=True).get_by_role('link',name='Atendimento',exact=True).focus()
     await page.keyboard.press('Enter')
     await expect(page.get_by_role('dialog',name='Navegação',exact=True)).to_have_count(0)
     await expect(page.get_by_role('heading',name='Outros caminhos',exact=True)).to_be_focused()
     assert await page.get_by_role('heading',name='Outros caminhos',exact=True).evaluate('(e)=>e.getBoundingClientRect().top')>=65
     await page.screenshot(path=str(SHOTS/'menu-destino-390.png'),animations='disabled')
     await page.get_by_role('button',name='Abrir menu',exact=True).click()
     await expect(page.get_by_role('dialog',name='Navegação',exact=True)).to_be_visible()
     await page.keyboard.press('Escape')
     await expect(page.get_by_role('dialog',name='Navegação',exact=True)).to_have_count(0)
     await expect(page.get_by_role('button',name='Abrir menu',exact=True)).to_be_focused()
     for linkname,heading in [('Formação 2027','Formação em Psicogenealogia 2027'),('EntreLaços 2027','Congresso EntreLaços 2027'),('Jornada','Uma jornada em quatro movimentos.')]:
      await page.get_by_role('button',name='Abrir menu',exact=True).click()
      dialog=page.get_by_role('dialog',name='Navegação',exact=True)
      await expect(dialog).to_be_visible()
      if linkname=='Formação 2027': await page.screenshot(path=str(SHOTS/'menu-390.png'),animations='disabled')
      await dialog.get_by_role('link',name=linkname,exact=True).focus();await page.keyboard.press('Enter')
      await expect(dialog).to_have_count(0)
      target=page.get_by_role('heading',name=heading,exact=True)
      await expect(target).to_be_focused()
      assert await target.evaluate('(e)=>e.getBoundingClientRect().top')>=65
     await page.get_by_role('tab',name='O Broto',exact=True).click()
     print('OK menu interno teclado e foco Formação/Congresso/Jornada/Atendimento, até duas ações')
    directory=page.get_by_role('navigation',name='Grupos dos Sites do LIZ',exact=True)
    if w<1024:
     await directory.scroll_into_view_if_needed()
     await directory.get_by_role('link',name='Livros e eventos',exact=True).focus()
     await page.keyboard.press('Enter')
     await expect(page.locator('#sites-grupo-2').get_by_role('heading',name='Livros e eventos',exact=True)).to_be_focused()
     await expect(page.locator('#sites-grupo-2').get_by_text('Catálogo de livros e publicações da Editora Liz.',exact=True)).to_be_visible()
     if w==390:
      await page.locator('#ecossistema').evaluate('(e)=>window.scrollTo({top:e.offsetTop-80,behavior:"instant"})')
      await page.evaluate('document.activeElement?.blur()')
      await page.screenshot(path=str(SHOTS/'diretorio-390.png'),animations='disabled')
    aulas=page.locator('#aulas');await aulas.scroll_into_view_if_needed()
    for title in ['Como funciona a PSICOGENEALOGIA?','Decifrando os Padrões da Sua Família','ÁRVORE SENSITIVA - ACESSANDO A MEMÓRIA DOS NOSSOS ANTEPASSADOS']:
     image=aulas.get_by_role('img',name='Miniatura oficial: '+title,exact=True)
     await image.scroll_into_view_if_needed(); await expect(image).to_have_js_property('complete',True)
     assert await image.evaluate('(i)=>i.naturalWidth')>0
    await expect(aulas.locator('iframe')).to_have_count(0)
    assert not any('youtube-nocookie' in r or 'youtube.com/embed/' in r for r in requests)
    if w in [390,1440]:
     await page.evaluate('document.activeElement?.blur()')
     await aulas.evaluate('(e)=>window.scrollTo({top:e.offsetTop-80,behavior:"instant"})')
     await page.screenshot(path=str(SHOTS/f'aulas-{w}.png'),animations='disabled')
     await page.locator('.liz-lessons').screenshot(path=str(SHOTS/f'videos-{w}.png'),animations='disabled')
     await page.locator('#top').get_by_role('img').scroll_into_view_if_needed()
     await page.locator('#top').get_by_role('img').screenshot(path=str(SHOTS/f'retrato-{w}.png'),animations='disabled')
    await page.get_by_role('link',name='Conhecer os atendimentos',exact=False).filter(has_text='Psicogenealogia e Cabalá · site').scroll_into_view_if_needed()
    assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    if w==1440:
     cases=[('hero',page.get_by_role('link',name='Encontrar meu caminho',exact=True)),('jornada',page.get_by_role('tabpanel').get_by_role('link',name='Formação Presencial São Paulo',exact=False)),('claro-escuro',page.get_by_role('link',name='Conhecer a Jornada Liz',exact=True)),('congresso',page.get_by_role('link',name='Conhecer o Congresso 2027',exact=True))]
     for label,target in cases:
      await target.scroll_into_view_if_needed();await target.focus();await page.keyboard.press('Shift+Tab');await page.keyboard.press('Tab')
      await expect(target).to_be_focused()
      assert await target.evaluate('(e)=>e.matches(":focus-visible")')
      style=await target.evaluate('(e)=>({outline:getComputedStyle(e).outlineColor,shadow:getComputedStyle(e).boxShadow})')
      assert 'rgb(37, 21, 61)' in style['outline'],style
      assert style['shadow']!='none',style
      rect=await target.bounding_box();await page.screenshot(path=str(SHOTS/f'foco-{label}-1440.png'),clip={'x':max(0,rect['x']-12),'y':max(0,rect['y']-12),'width':rect['width']+24,'height':rect['height']+24},animations='disabled')
     print('OK quatro focos visíveis via Tab')
    assert not errors,errors; assert not bad,bad
    (ROOT/f'hrefs-{w}.json').write_text(json.dumps(sorted(hrefs),ensure_ascii=False,indent=2))
    print('OK',w,json.dumps(metrics,ensure_ascii=False),'console/HTTP errors',errors,bad)
   except Exception:
    print('FAILED',w,page.url);print(await page.locator('body').aria_snapshot());await page.screenshot(path=str(SHOTS/'failure.png'));raise
   finally: await context.close()
  context=await browser.new_context(viewport={'width':390,'height':844},reduced_motion='reduce');page=await context.new_page()
  await page.goto('http://localhost:8080/#jornada-broto',wait_until='domcontentloaded')
  await expect(page.get_by_role('tab',name='O Broto',exact=True)).to_have_attribute('aria-selected','true')
  assert await page.evaluate('getComputedStyle(document.documentElement).scrollBehavior')=='auto'
  assert await page.locator('.liz-portrait-image').evaluate('(i)=>getComputedStyle(i).animationName')=='none'
  await page.get_by_role('tab',name='O Broto',exact=True).focus();await page.keyboard.press('End')
  await expect(page.get_by_role('tab',name='A Floresta',exact=True)).to_be_focused()
  print('OK reduced motion, deep link and keyboard')
  await page.goto('http://localhost:8080/?origem=visitante#jornada',wait_until='domcontentloaded')
  await expect(page.get_by_role('tab',name='A Semente',exact=True)).to_have_attribute('aria-selected','true')
  await page.get_by_role('tab',name='O Broto',exact=True).click();await page.go_back()
  await expect(page.get_by_role('tab',name='A Semente',exact=True)).to_have_attribute('aria-selected','true')
  assert page.url.endswith('?origem=visitante#jornada')
  await page.get_by_role('tab',name='O Broto',exact=True).click();await page.get_by_role('tab',name='A Árvore',exact=True).click();await page.go_back()
  await expect(page.get_by_role('tab',name='O Broto',exact=True)).to_have_attribute('aria-selected','true')
  await page.evaluate('window.__shared=[];Object.defineProperty(navigator,"share",{configurable:true,value:async(d)=>window.__shared.push(d)})')
  await page.get_by_role('button',name='Compartilhar etapa',exact=True).click()
  await expect(page.get_by_text('Etapa compartilhada.',exact=True)).to_be_visible()
  shared=await page.evaluate('window.__shared[0].url');assert shared=='http://localhost:8080/#jornada-broto',shared
  assert '?origem=visitante' in page.url
  await page.get_by_role('tab',name='A Floresta',exact=True).click()
  await page.route('https://formacaoliz2027.lovable.app/',lambda r:r.fulfill(status=200,content_type='text/html',body='<html><body><h1>Destino externo de teste</h1></body></html>'))
  await page.get_by_role('tabpanel').get_by_role('link',name='Formação 2027',exact=False).click()
  await expect(page.get_by_role('heading',name='Destino externo de teste',exact=True)).to_be_visible()
  await page.go_back()
  await expect(page.get_by_role('tab',name='A Floresta',exact=True)).to_have_attribute('aria-selected','true')
  assert page.url.endswith('?origem=visitante#jornada-floresta')
  print('OK generic history, slugs, sharing privacy, external return (destination stub)')
  await page.locator('#aulas').scroll_into_view_if_needed()
  async with page.expect_popup() as popup_info:
   await page.get_by_role('link',name='Como funciona a PSICOGENEALOGIA? — 28:50 — Abrir no YouTube, nova aba',exact=True).click()
  popup=await popup_info.value
  await popup.wait_for_load_state('domcontentloaded')
  try:
   await expect(popup).to_have_url('https://www.youtube.com/watch?v=KZyH64GcCgM')
  except Exception:
   print('POPUP FAILED URL',popup.url);print(await popup.locator('body').aria_snapshot());raise
  print('OK clique real no vídeo abre destino oficial',popup.url)
  print('YouTube snapshot:',(await popup.locator('body').aria_snapshot())[:1400])
  await popup.close()
  for filename in ['leticia-mahatma-editorial-800.webp.asset.json','leticia-mahatma-editorial-1680.webp.asset.json']:
   pointer=json.loads((Path('/dev-server/src/assets')/filename).read_text());r=await context.request.get('http://localhost:8080'+pointer['url']);assert r.status==200
   assert len(await r.body())==pointer['size'];print('OK permanent asset',filename,r.status,pointer['size'])
  (ROOT/'medicoes.json').write_text(json.dumps(measurements,ensure_ascii=False,indent=2))
  await browser.close()
asyncio.run(main())
