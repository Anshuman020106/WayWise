$ErrorActionPreference = "Continue"
$base = "c:\Users\Anshu\Downloads\travel\.artifacts\stitch\waywise"

# Screen data: screenId, title (sanitized for filenames), htmlUrl, screenshotUrl
$screens = @(
    @{
        id = "f432abb548844f2db6d7512936e8265d"
        title = "01-waywise-trip-planner-flow"
        htmlUrl = "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1OTdiZjA0ODA5M2EwN2M0Y2YwZDA3MmZhZjhmEgsSBxC69K2z3wIYAZIBIwoKcHJvamVjdF9pZBIVQhMyOTc1NTQyNTMxMTY0NTg5ODEx&filename=&opi=89354086"
        screenshotUrl = ""
    },
    @{
        id = "94ebebd134fc498595b4e0cba5ff5186"
        title = "02-trip-setup-waywise-fixes"
        htmlUrl = "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1OTdiZTU1MTdiNjYwOTI1Yzc3OWQxMzJmYTc4EgsSBxC69K2z3wIYAZIBIwoKcHJvamVjdF9pZBIVQhMyOTc1NTQyNTMxMTY0NTg5ODEx&filename=&opi=89354086"
        screenshotUrl = "https://lh3.googleusercontent.com/aida/AEtjO1V_u6RHQGnmXAHZ-uRp_11uRlPtKQhm_mzzwVLTrJNc0ffEOci7fF3pAFql4aJ-GG_G8lFwFP8Fo7wGFNt-2RpYc5OnTts0b8pZ4BQrZ1oY63t1TfEiLZOvjExKUr0rwhvUls0-uUKHM9HPluI5CAo-py0HohSGRM4NmVv1IocGRVnZx9xsVLdWQFhN8POe0A0f8woucHfizgA3fdabNrS_1-NjgjK5KRyKMMSeUhH9UFL76vgECSKrGZU"
    },
    @{
        id = "fcce9fcc3d5840799d359af8b7ffdbaf"
        title = "03-add-places-real-time-trip-planner"
        htmlUrl = "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1OTdiZTRlZDZiZDQwNzc5ODM5NGNkMzgzZWVkEgsSBxC69K2z3wIYAZIBIwoKcHJvamVjdF9pZBIVQhMyOTc1NTQyNTMxMTY0NTg5ODEx&filename=&opi=89354086"
        screenshotUrl = "https://lh3.googleusercontent.com/aida/AP1WRLv980p3uxZr80fVsBlOVynol_aj-Ir2ubvD0doqgtjK9rgZnFTNxp7uOmxpfB0LE9oWclJsV_K3Xy7sFVi-mGwJ4QkF5vStqSzHfeVO7ysU9Pk7zwg35_sES3MGKvAgbUxMvXTMuKCgd2a2JhrXyfJXCihweAJrazzWLX2E-cJ9gJfffVSoCY0vA8zjaoTkKGBeNME4qNNUdnFNbY1XnVLfX6suafuKiyNHbCZhkUSc0UPIh1IpfT2Cn6I"
    },
    @{
        id = "5815e6870a3e441fb571cce809cdbc56"
        title = "04-trip-memory-real-time-trip-planner"
        htmlUrl = "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1OTdiZTUzNTg5ODkwMzM4NGIyM2NlMjQ3YjNlEgsSBxC69K2z3wIYAZIBIwoKcHJvamVjdF9pZBIVQhMyOTc1NTQyNTMxMTY0NTg5ODEx&filename=&opi=89354086"
        screenshotUrl = "https://lh3.googleusercontent.com/aida/AP1WRLvxpXe6gnQNdi3E69ZvZii_ATSXdGDUvR4JyMumhRfQC_whI45cb981gt4mrIM44gGPCGt8ISRB0Era2gF8clGNPSjF3S2dvE68TYxI0cfm1NbMVroSB5CQF1mUdBLCyeAAXLbllyEoxKwE_5J2cQuRaINj9XyogKeVgy_qrU7LhF9pUfd2-aWZyzl-4ecUsiUJ9wkKb3HSTOZpFmDvWXWBT21k46CskcQTSPlvn_RCSUY892woJ5bbPg"
    },
    @{
        id = "997cbc12c7be4fcca84e792a32263c7e"
        title = "05-live-trip-dynamic-waywise"
        htmlUrl = "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1OTdiZTU0NGNlMTQwNzNhZTQ1ZTU5MWY4NWRhEgsSBxC69K2z3wIYAZIBIwoKcHJvamVjdF9pZBIVQhMyOTc1NTQyNTMxMTY0NTg5ODEx&filename=&opi=89354086"
        screenshotUrl = "https://lh3.googleusercontent.com/aida/AP1WRLtiIc0LzjFXgNvdHwaO725C8-cqvBpunTobJL2MSV7IGbbE3WmSk7EojeVlsV2lsWrYFTL87pfqqd-z00NpD797hrJzFAlQYI_SRZR_SbMjIWkUfnDE6HQmdXAlC9RTlAC7cktmvMJvi1OnUi6hbha_Ztzt0o1gX02mlelumfDNOZgJup7AlKuY4DvkI4tKnY7YOTC0_Lz7mVwC3FAU-D2nttEm4d_H7tWIt_5muCFjVTg5gF0WPsgoP14"
    },
    @{
        id = "99e4d49438d1498e9a1b0738aa8f94ff"
        title = "06-landing-real-time-trip-planner"
        htmlUrl = "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1OTdiZTRhNjA5YmIwMWE2MjgwYzkyMWY1YWJkEgsSBxC69K2z3wIYAZIBIwoKcHJvamVjdF9pZBIVQhMyOTc1NTQyNTMxMTY0NTg5ODEx&filename=&opi=89354086"
        screenshotUrl = "https://lh3.googleusercontent.com/aida/AEtjO1X4XfbDPE2W_CtmDM3sc5nhUd3pXcPfnnST15J9QdDZavdNtlFmfphZaTVf87gDOK0DAUA88mE1Ns4CBpBLqjl-lsRUU2giHLp3X_sxaRVWjgN-FcTLn_lIu9UdwrmbpxWP90naE6ayNZ-ie5XROTm0zlAEJ6fFC2o13qjj1GSDx5B8w-jg1NDhQMTkxPG_pC_iUEVhv3QkM885HpAnhC495NhWDY82RfzbdZ9nSeVVQ0XzdPaSgTCy0gQ"
    }
)

foreach ($screen in $screens) {
    $htmlPath = Join-Path $base "html\$($screen.title).html"
    $screenshotPath = Join-Path $base "screenshots\$($screen.title).png"
    
    Write-Host "Downloading HTML for: $($screen.title)..."
    try {
        Invoke-WebRequest -Uri $screen.htmlUrl -OutFile $htmlPath -UseBasicParsing
        Write-Host "  -> HTML saved to: $htmlPath"
    } catch {
        Write-Host "  -> ERROR downloading HTML: $_"
    }
    
    if ($screen.screenshotUrl -ne "") {
        Write-Host "Downloading screenshot for: $($screen.title)..."
        try {
            Invoke-WebRequest -Uri $screen.screenshotUrl -OutFile $screenshotPath -UseBasicParsing
            Write-Host "  -> Screenshot saved to: $screenshotPath"
        } catch {
            Write-Host "  -> ERROR downloading screenshot: $_"
        }
    } else {
        Write-Host "  -> No screenshot available for: $($screen.title)"
    }
}

Write-Host "`nAll downloads complete!"
