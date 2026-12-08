$ErrorActionPreference = "Stop"
$dir = "D:\FETRA\src\assets\figma"
New-Item -ItemType Directory -Force -Path $dir | Out-Null

$assets = @{
  "start-bg.png" = "https://www.figma.com/api/mcp/asset/de5dc83a-c1e5-4061-9bad-16325d4451ad.png"
  "fetra-logo.png" = "https://www.figma.com/api/mcp/asset/76ea3de8-b988-40f7-8c8b-ba54214f217d.png"
  "start-ellipse-top.svg" = "https://www.figma.com/api/mcp/asset/b3dffc1c-b9bb-4079-bdbb-081e2bb53c5d.svg"
  "start-ellipse-mist.svg" = "https://www.figma.com/api/mcp/asset/8c236f63-f6b0-43b1-99b5-119f78789707.svg"
  "loading-wave-bg.svg" = "https://www.figma.com/api/mcp/asset/ca45fd15-e27a-4757-8db1-387e31513969.svg"
  "loading-wave-accent1.svg" = "https://www.figma.com/api/mcp/asset/ad79e222-dd9c-4032-b279-2b2ea4cce984.svg"
  "loading-wave-accent2.svg" = "https://www.figma.com/api/mcp/asset/27d178d8-a388-4489-8c01-7950e6095dab.svg"
  "loading-smile-arc.svg" = "https://www.figma.com/api/mcp/asset/f610c263-d009-4f70-8ff7-16aecb7ee863.svg"
  "loading-spinner.svg" = "https://www.figma.com/api/mcp/asset/33a61efb-e678-45dd-a263-35c2d00d3c45.svg"
  "loading-wave-accent3.svg" = "https://www.figma.com/api/mcp/asset/06a49346-3a70-4ae2-b111-05cd4e386eaa.svg"

  "splash-hero.png" = "https://www.figma.com/api/mcp/asset/2e359701-b661-460c-9f1d-f23de7f256be.png"
  "blob-orange-lg.svg" = "https://www.figma.com/api/mcp/asset/f4058ca8-9742-48e4-bda9-50e4bba24421.svg"
  "blob-green-lg.svg" = "https://www.figma.com/api/mcp/asset/ef74ada7-b8d5-4e09-8940-39945cd960b1.svg"
  "blob-orange-sm.svg" = "https://www.figma.com/api/mcp/asset/ca6fd4ab-46f0-44eb-a5e7-458ee0004c7f.svg"
  "blob-green-sm.svg" = "https://www.figma.com/api/mcp/asset/6916d23a-7328-4853-bf20-455e94c98766.svg"
  "feat-icon-bg-1.svg" = "https://www.figma.com/api/mcp/asset/f4f3ce24-acee-4e5c-b0ec-befe2e79eb7e.svg"
  "feat-icon-1.svg" = "https://www.figma.com/api/mcp/asset/7f37262d-d5c5-4ace-8185-6b61042378ba.svg"
  "feat-icon-bg-2.svg" = "https://www.figma.com/api/mcp/asset/e2f07276-5887-40a3-b214-753eb3281c52.svg"
  "feat-icon-2.svg" = "https://www.figma.com/api/mcp/asset/e4d3ffce-f2d6-4305-8ea2-45f8c9186215.svg"
  "feat-icon-bg-3.svg" = "https://www.figma.com/api/mcp/asset/ddb39eaa-f552-4f3f-9180-02b68301ad7c.svg"
  "feat-icon-3.svg" = "https://www.figma.com/api/mcp/asset/cc4dfe8a-c9ab-4f8a-9cab-7130c53b3710.svg"

  "login-hero.png" = "https://www.figma.com/api/mcp/asset/2c1a57f7-61aa-4b18-894f-e907b429c64c.png"
  "login-wave.svg" = "https://www.figma.com/api/mcp/asset/2b896e19-4263-4352-89a1-d146c0473603.svg"
  "icon-graduation.svg" = "https://www.figma.com/api/mcp/asset/89222584-ca0a-4ef3-a17a-2a6569ae9fd2.svg"
  "icon-parent.svg" = "https://www.figma.com/api/mcp/asset/60a861ae-6150-4212-8489-9b3e7a526395.svg"
  "icon-person.svg" = "https://www.figma.com/api/mcp/asset/77f1016d-de8f-4f11-a3b1-4e662a5caee2.svg"
  "icon-clear.svg" = "https://www.figma.com/api/mcp/asset/6b8a3c95-9255-47d2-8519-3a59f7a19a83.svg"
  "icon-lock.svg" = "https://www.figma.com/api/mcp/asset/a46b0e2a-dbaa-45f9-804e-007d98a6d333.svg"
  "icon-eye-slash.svg" = "https://www.figma.com/api/mcp/asset/f0ede1d7-3a8f-4649-b383-af4c22f93982.svg"
  "icon-checkmark.svg" = "https://www.figma.com/api/mcp/asset/044f7680-f262-4073-8d5f-3f2cabfa5cfa.svg"
  "icon-google.svg" = "https://www.figma.com/api/mcp/asset/876ab652-6e29-4df4-95db-b2675cd955c4.svg"
  "icon-signup-person.svg" = "https://www.figma.com/api/mcp/asset/51b0153c-f036-42c3-b0a5-46a36d59550f.svg"
  "icon-teacher.svg" = "https://www.figma.com/api/mcp/asset/6fa575b5-4ee7-41ba-9d33-5e0a678e9b08.svg"
  "icon-school.svg" = "https://www.figma.com/api/mcp/asset/bfdbb3eb-b6d9-4e8c-8ac3-890107245008.svg"
}

foreach ($item in $assets.GetEnumerator()) {
  $out = Join-Path $dir $item.Key
  curl.exe -sL $item.Value -o $out
  if ((Get-Item $out).Length -eq 0) {
    Write-Warning "Empty file: $($item.Key)"
  } else {
    Write-Host "Downloaded $($item.Key)"
  }
}
