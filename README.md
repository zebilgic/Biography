git init
git add .
git commit -m "all data"
git remote add origin GİTHUB_URL
git push -u origin main 


 #### Proje bilgisi
#### Kurulu paketleri listeler.
npm list

#### Sadece ana paketleri (alt bağımlılıkları göstermez).
npm list --depth=0

#### Güncellenmesi gereken paketleri gösterir.
npm outdated

#### Paket kurma
npm install paket_adi

#### Paketleri package.json’a kaydetmeden kurmak
npm install paket_adi --no-save

####  Paket kaldırmak
npm uninstall paket_adi

####  Paket güncellemek
npm update paket_adi

####  Tüm paketleri güncellemek:
npm update


#### Geliştirme bağımlılığı olarak kurmak
npm install parcel --save-dev
npm install parcel -D

#### Paketleri temizlemek:
rm -rf node_modules
npm install


#### Paket önbelleğini temizlemek:
npm cache clean --force


#### Küresel (global) kurulum:
npm install -g live-server
npm view paket_adi versions


#### Paket aramak:
npm search paket_adi

#### vite
#### Daha modern ve hızlı:
npm create vite@latest
npm create vite@latest -y

#### DİKKKKKATTTTT
#### Artık CDN yerine node_modules/@fortawesome/fontawesome-free/css/all.min.css kullanabilirsin.


#### Tek seferde birden fazla kütüphane eklemek (--save)
npm install bootstrap sass jquery jquery-ui @popperjs/core  --save
npm install wowjs animate.css sweetalert2  counterup2  --save
npm install @fortawesome/fontawesome-free  --save
npm install gh-pages aos axios --save

#### Tek seferde birden fazla kütüphane eklemek (--save-dev)
npm install browser-sync eslint lite-server parcel prettier --save-dev

####  DOSYALI (CDN'SIZ)
    <!-- important dependencies -->
    <!-- jquery -->
    <script src="./node_modules/jquery/dist/jquery.min.js"></script>

    <!-- Bootstrap CSS -->
    <link rel="stylesheet" href="./node_modules/bootstrap/dist/css/bootstrap.min.css" />

    <!-- Font Awesome (npm ile) -->
    <link rel="stylesheet" href="./node_modules/@fortawesome/fontawesome-free/css/all.min.css" />

    <!-- Animate CSS -->
    <link rel="stylesheet" href="./node_modules/animate.css/animate.min.css" />

    <!-- jquery  -->
    <script src="./node_modules/jquery/dist/jquery.min.js"></script>

    <!-- jQuery UI CSS -->
    <link rel="stylesheet" href="./node_modules/jquery-ui/dist/themes/base/jquery-ui.css" />

    <!-- jQuery UI JS -->
    <script src="./node_modules/jquery-ui/dist/jquery-ui.min.js"></script>

#### CDN
npm install bootstrap @popperjs/core
Bootstrap5 Kullanımı:
<link rel="stylesheet" href="./node_modules/bootstrap/dist/css/bootstrap.min.css">
<script src="./node_modules/@popperjs/core/dist/umd/popper.min.js"></script>
<script src="./node_modules/bootstrap/dist/js/bootstrap.min.js"></script>

<!-- Google Font-->
<link
  href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@200;400&display=swap"
  rel="stylesheet"
/>

<!-- Bootstrap CDN CSS v5.2.1 -->
<!-- <link
  href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css"
  rel="stylesheet"
  integrity="sha384-T3c6CoIi6uLrA9TneNEoa7RxnatzjcDSCmG1MXxSR1GAsXEV/Dwwykc2MPK8M2HN"
  crossorigin="anonymous"
/> -->

#### AOS (Animate On Scroll) Local
#### Scroll ile animasyon tetiklemek için wow.js alternatifi.
npm install aos             (local ve canlı ortam ve proje için gerekli)

npm install aos --save      (local ve canlı ortam ve proje için gerekli)
npm install aos --save-dev  (local ve geliştirme ortam ve proje için gerekli)
npm install aos -g          (glocal ve  proje için gerekli)


#### DİKKKKKATTTTT
#### Artık CDN yerine node_modules/@fortawesome/fontawesome-free/css/all.min.css kullanabilirsin.

#### Font Awesome (npm ile)
npm install @fortawesome/fontawesome-free

#### Statik sayfanı modern bir yapıya taşımak istiyorsan:
#### parcel Hızlı bundler:
npm install --save-dev parcel

#### sass
#### CSS’i SCSS ile yazmak:
npm install sass

#### eslint / prettier
####  Kodun temiz ve düzenli olması için:
npm install --save-dev eslint prettier

#### Küçük Proje İyileştirme Paketleri
#### browser-sync (live reload)
npm install --save-dev browser-sync

#### axios
#### API istekleri için:
npm install axios

#### lite-server
#### Sadece HTML/JS/CSS projelerini çalıştırmak için:
npm install --save-dev lite-server

#### gh-pages
#### Projeyi GitHub Pages’a deploy etmek için:
npm install gh-pages

npm run start
VEYA
npm start

https://www.w3schools.com/html/

