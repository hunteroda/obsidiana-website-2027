$ErrorActionPreference = 'Stop'
$taskRoot = $PSScriptRoot
$base = 'https://obsidianatokenbridge.com'
$pageMap = [ordered]@{
  '/' = 'index.html'
  '/services/' = 'page-services.html'
  '/about/' = 'page-about.html'
  '/contact/' = 'page-contact.html'
  '/terms-of-service/' = 'page-terms-of-service.html'
  '/privacy-policy-2/' = 'page-privacy-policy-2.html'
}
$styleUrl = $null
$scriptUrl = $null
foreach ($route in $pageMap.Keys) {
  $response = Invoke-WebRequest -Uri ($base + $route)
  $html = $response.Content
  if ($html -match 'id="wpadminbar"') { throw 'Refusing an authenticated page snapshot.' }
  if (-not $styleUrl) { $styleUrl = [regex]::Match($html, 'https://obsidianatokenbridge\.com/wp-content/themes/obsidiana/assets/css/obsidiana\.css[^"''<> ]*').Value }
  if (-not $scriptUrl) { $scriptUrl = [regex]::Match($html, 'https://obsidianatokenbridge\.com/wp-content/themes/obsidiana/assets/js/main\.js[^"''<> ]*').Value }
  $html = [regex]::Replace($html, '(?is)<script\b[^>]*>.*?</script>', '')
  $html = [regex]::Replace($html, '(?is)<iframe\b[^>]*>.*?</iframe>', '<p class="preview-contact-note">Contact submissions are disabled in this development preview.</p>')
  $html = [regex]::Replace($html, '(?is)<form\b[^>]*>.*?</form>', '<p class="preview-contact-note">Contact submissions are disabled in this development preview.</p>')
  $html = [regex]::Replace($html, '(?is)<meta\b[^>]*name=["'']robots["''][^>]*>', '')
  $html = [regex]::Replace($html, '(?is)<meta\b[^>]*name=["'']ga-id["''][^>]*>', '')
  $html = [regex]::Replace($html, 'https://obsidianatokenbridge\.com/wp-content/themes/obsidiana/assets/css/obsidiana\.css[^"''<> ]*', '/tokenbridge.css')
  $html = [regex]::Replace($html, '(?i)(href=["''])https://(?:www\.)?obsidianatokenbridge\.com(?=[/"''])', '$1')
  $html = [regex]::Replace($html, '(?i)href=(["''])\1', 'href="/"')
  $html = $html.Replace('</head>', '<meta name="robots" content="noindex, nofollow"><meta name="tokenbridge-source" content="anonymous public website capture 2026-10-28"></head>')
  $html = $html.Replace('</body>', '<aside class="preview-notice" aria-label="Development status">Development preview · Existing public website baseline · Contact submissions disabled</aside><script src="/tokenbridge.js" defer></script></body>')
  [IO.File]::WriteAllText((Join-Path $taskRoot $pageMap[$route]), $html, [Text.UTF8Encoding]::new($false))
  Write-Output ("Captured " + $route)
}
if (-not $styleUrl -or -not $scriptUrl) { throw 'Active theme assets could not be identified.' }
$css = (Invoke-WebRequest -Uri $styleUrl).Content
$css = $css.Replace('../images/', 'https://obsidianatokenbridge.com/wp-content/themes/obsidiana/assets/images/')
$css += "`n.preview-notice{position:fixed;bottom:0;left:0;right:0;z-index:99999;padding:7px 14px;background:#161c22;color:#e9e9e9;font:12px/1.5 system-ui;text-align:center;border-top:1px solid #67717b}.preview-contact-note{padding:24px;text-align:center}body{padding-bottom:34px}`n"
[IO.File]::WriteAllText((Join-Path $taskRoot 'tokenbridge.css'), $css, [Text.UTF8Encoding]::new($false))
$js = (Invoke-WebRequest -Uri $scriptUrl).Content
$js = ($js -split '/\* Cookie Consent \*/', 2)[0]
[IO.File]::WriteAllText((Join-Path $taskRoot 'tokenbridge.js'), $js, [Text.UTF8Encoding]::new($false))
Write-Output 'Imported anonymous preview HTML and editable theme CSS/navigation JS. No production changes.'
