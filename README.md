# asan müraciət — İdarəetmə paneli

Figma dizaynı əsasında hazırlanmış admin panel (HTML + CSS + JavaScript, heç bir framework yoxdur).

## Bölmələr
- **Struktur bölmələr** — qurumlar cədvəli, açılan alt qurumlar, filter, "Yeni qurum əlavə et" modalı
- **İstifadəçilər** — istifadəçi cədvəli, rol nişanları, FİN ilə "Yeni istifadəçi əlavə et" modalı
- **Müraciətlərin təsnifatı** — fəaliyyət sahələri, alt təsnifat sayları
- **Alt təsnifatlar** — sol tərəfdə kateqoriya siyahısı, sağda alt təsnifat cədvəli
- **Hazır qeyd mətnləri** — kart görünüşü
- **Məlumatlandırma** və **Müraciətlər** — status nişanları ilə cədvəllər

Axtarış, filter panelləri, səhifələmə, modal pəncərələr və mobil görünüş (responsive) daxildir.

## Lokal işə salmaq
Sadəcə `index.html` faylını brauzerdə açın — server lazım deyil.

## GitHub Pages-də deploy

1. GitHub-da yeni repozitoriya yaradın (məsələn, `asan-muraciet`).
2. Faylları yükləyin:
   ```bash
   git init
   git add .
   git commit -m "İlk versiya"
   git branch -M main
   git remote add origin https://github.com/USERNAME/asan-muraciet.git
   git push -u origin main
   ```
3. Repozitoriyada **Settings → Pages** bölməsinə keçin.
4. **Source**: `Deploy from a branch`, **Branch**: `main` / `(root)` seçin və **Save** basın.
5. Bir neçə dəqiqə sonra sayt bu ünvanda açılacaq:
   `https://USERNAME.github.io/asan-muraciet/`

> `USERNAME` yerinə öz GitHub istifadəçi adınızı yazın.
