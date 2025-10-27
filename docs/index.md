[Inter](/README.md)

# <a name="top" id="top"></a> Документация Front-end части проекта

Оглавление:

- [Общее](#common)
  - [Соглашения](#style-guide)
  - [Структура](#structure)
    - [Ключевые моменты](#structure-key)
  - [Структура компонентов Vue](#components-struct)
  - [Стилизация](#style)
  - [API](#api)
  - [Скриптинг](#scripts)
  - [Шрифты](#fonts)
    - [Работа с иконочным шрифтом](icons.md)
- [Компоненты](#components)
  - [Макеты страниц](#layouts)
    - [Page](components/layouts/page.md)
    - [LoginRegisterLayout](components/layouts/login-register.md)
    - [Header](components/layouts/header.md)
    - [Footer](components/layotus/footer.md)
  - Страницы
    - [Авторизация](components/pages/login.md)
    - [Регистрация](components/pages/register.md)
    - [Оплата](components/pages/payment.md)
  - [Компоненты представлений и макетов](components/components/index.md)

## <a name="common" id="common"></a> Общее [^](#top)

### Соглашения Vue.js <a name="style-guide" id="style-guide"></a> [^](#top)

Настоятельно рекомендуется прочитать стайл-гайд из документации Vue.js во избежание ошибок линтера и достижения порядка в кодовой базе и наилучшего понимания работы проекта.

-> [Рекомендации Vue.js](https://ru.vuejs.org/v2/style-guide/index.html)

### <a name="structure" id="structure"></a> Структура [^](#top)

```bash
.gitignore
.nvmrc
README.md
babel.config.js
package-lock.json
package.json
public
   |-- browserconfig.xml
   |-- css
   |   |-- main.css
   |   |-- min.css
   |-- favicon.ico
   |-- fonts
   |   |-- Inter
   |   |   |-- Inter-Black.woff
   |   |   |-- Inter-Black.woff2
   |   |   |-- Inter-Bold.woff
   |   |   |-- Inter-Bold.woff2
   |   |   |-- Inter-ExtraBold.woff
   |   |   |-- Inter-ExtraBold.woff2
   |   |   |-- Inter-ExtraLight.woff
   |   |   |-- Inter-ExtraLight.woff2
   |   |   |-- Inter-Light.woff
   |   |   |-- Inter-Light.woff2
   |   |   |-- Inter-Medium.woff
   |   |   |-- Inter-Medium.woff2
   |   |   |-- Inter-Regular.woff
   |   |   |-- Inter-Regular.woff2
   |   |   |-- Inter-SemiBold.woff
   |   |   |-- Inter-SemiBold.woff2
   |   |   |-- Inter-Thin.woff
   |   |   |-- Inter-Thin.woff2
   |   |   |-- stylesheet.scss
   |   |-- icons
   |   |   |-- README.md
   |   |   |-- glipf-icon.eot
   |   |   |-- glipf-icon.svg
   |   |   |-- glipf-icon.ttf
   |   |   |-- glipf-icon.woff
   |   |-- robotobold
   |   |   |-- roboto-bold-webfont.woff
   |   |   |-- roboto-bold-webfont.woff2
   |   |-- robotolight
   |   |   |-- roboto-light-webfont.woff
   |   |   |-- roboto-light-webfont.woff2
   |   |-- robotomedium
   |   |   |-- roboto-medium-webfont.woff
   |   |   |-- roboto-medium-webfont.woff2
   |   |-- robotoregular
   |   |   |-- roboto-regular-webfont.woff
   |   |   |-- roboto-regular-webfont.woff2
   |-- img
   |   |-- apple-touch-icon.png
   |   |-- bg
   |   |   |-- adress-bg-light.jpg
   |   |   |-- adress-bg.jpg
   |   |   |-- application-bg-light.png
   |   |   |-- application-bg.png
   |   |   |-- city-bg.jpg
   |   |   |-- head-bg-light.png
   |   |   |-- head-bg.png
   |   |   |-- insurance-bg.jpg
   |   |   |-- meeting-owners-light.png
   |   |   |-- meeting-owners.png
   |   |   |-- moon-bg.jpg
   |   |   |-- pa-bg-light.png
   |   |   |-- pa-bg.png
   |   |   |-- payment-bg-light.png
   |   |   |-- payment-bg.png
   |   |   |-- pig-bg.jpg
   |   |   |-- profile-bg-light.png
   |   |   |-- profile-bg.png
   |   |   |-- qustion-bg-light.png
   |   |   |-- qustion-bg.png
   |   |   |-- top-2-bg-light.png
   |   |   |-- top-2-bg.png
   |   |   |-- top-bg-light.png
   |   |   |-- top-bg.png
   |   |-- favicon.ico
   |   |-- favicon.png
   |   |-- icons
   |   |   |-- admin.png
   |   |   |-- arrow-icon.png
   |   |   |-- arrow-up.png
   |   |   |-- arrow2-icon.svg
   |   |   |-- check-2.png
   |   |   |-- check-2.svg
   |   |   |-- check.png
   |   |   |-- clock-2.png
   |   |   |-- delete.png
   |   |   |-- delete.svg
   |   |   |-- house.png
   |   |   |-- message.png
   |   |   |-- monitor.png
   |   |   |-- send.png
   |   |   |-- send.svg
   |   |   |-- svg
   |   |   |   |-- calendar.svg
   |   |   |   |-- check.svg
   |   |   |   |-- clip.svg
   |   |   |   |-- clock-2.svg
   |   |   |   |-- clock.svg
   |   |   |   |-- discount.svg
   |   |   |   |-- download.svg
   |   |   |   |-- drop.svg
   |   |   |   |-- electricity.svg
   |   |   |   |-- events-2.svg
   |   |   |   |-- events.svg
   |   |   |   |-- file-download.svg
   |   |   |   |-- house.svg
   |   |   |   |-- key.svg
   |   |   |   |-- mail-2.svg
   |   |   |   |-- mail.svg
   |   |   |   |-- message-2.svg
   |   |   |   |-- message-3.svg
   |   |   |   |-- message.svg
   |   |   |   |-- monitor.svg
   |   |   |   |-- news.svg
   |   |   |   |-- payment.svg
   |   |   |   |-- phone-2.svg
   |   |   |   |-- phone.svg
   |   |   |   |-- placeholder.svg
   |   |   |   |-- polls.svg
   |   |   |   |-- qustion.svg
   |   |   |   |-- receipts.svg
   |   |   |   |-- remove.svg
   |   |   |   |-- testimony.svg
   |   |   |   |-- user-2.svg
   |   |   |   |-- user-3.svg
   |   |   |   |-- user.svg
   |   |   |   |-- view.svg
   |   |   |-- timer.png
   |   |   |-- user.png
   |   |-- static
   |   |   |-- application
   |   |   |   |-- app-store.svg
   |   |   |   |-- google-play.svg
   |   |   |-- logo.jpg
   |   |   |-- logo.png
   |   |   |-- news-detailed
   |   |   |   |-- 01.jpg
   |   |   |-- phone.png
   |   |   |-- preview
   |   |   |   |-- 1.jpg
   |   |   |   |-- 2.jpg
   |   |   |   |-- 3.jpg
   |   |   |   |-- 4.jpg
   |   |   |   |-- 5.jpg
   |   |   |   |-- 6.jpg
   |   |   |-- special-offer
   |   |   |   |-- 01.jpg
   |-- index.html
   |-- js
   |   |-- main.js
   |   |-- min.js
   |-- libs
   |   |-- Chart.min.js
   |   |-- bootstrap.min.js
   |   |-- css
   |   |   |-- bootstrap.min.css
   |   |   |-- hamburgers.min.css
   |   |   |-- jquery.datetimepicker.min.css
   |   |   |-- jquery.mCustomScrollbar.min.css
   |   |   |-- reset.css
   |   |   |-- slick.css
   |   |-- jquery.datetimepicker.min.js
   |   |-- jquery.mCustomScrollbar.concat.min.js
   |   |-- jquery.maskedinput.min.js
   |   |-- jquery.min.js
   |   |-- modernizr-2.8.3.min.js
   |   |-- slick.min.js
   |-- robots.txt
src
   |-- App.vue
   |-- api
   |   |-- account.js
   |   |-- additionalService.js
   |   |-- common.js
   |   |-- config.js
   |   |-- meter.js
   |   |-- news.js
   |   |-- oss.js
   |   |-- polls.js
   |   |-- request.js
   |-- assets
   |   |-- logo.png
   |-- components
   |   |-- Modal.vue
   |   |-- Page.vue
   |   |-- breadcrumbs
   |   |   |-- BreadcrumbsItem.vue
   |   |   |-- TheBreadcrumbs.vue
   |   |-- modals
   |   |   |-- addAccountIdentModal.vue
   |   |   |-- addMeterModal.vue
   |   |   |-- closeRequestModal.vue
   |   |   |-- contactSupportModal.vue
   |   |   |-- emailForPayModal.vue
   |   |   |-- modalWrapper.vue
   |   |   |-- newRequestModal.vue
   |   |   |-- payModal.vue
   |   |   |-- personalDataPoliticsModal.vue
   |   |   |-- supportModalChat.vue
   |   |   |-- supportModalChatWithousAuth.vue
   |   |-- polls
   |   |   |-- PollForm.vue
   |   |   |-- PollItem.vue
   |   |-- ui
   |   |   |-- CartItem.vue
   |   |   |-- ServiceItem.vue
   |   |   |-- ShopItem.vue
   |   |   |-- SwitchBtn.vue
   |-- debug.log
   |-- element-variables.scss
   |-- layouts
   |   |-- Footer.vue
   |   |-- Header.vue
   |   |-- LoginRegisterLayout.vue
   |-- main.js
   |-- mixins
   |   |-- additionalService.js
   |   |-- cart.js
   |   |-- config.js
   |   |-- currentUser.js
   |   |-- detectScreen.js
   |   |-- index.js
   |   |-- modals.js
   |   |-- utils.js
   |-- pages
   |   |-- Announcement.vue
   |   |-- Home.vue
   |   |-- IndexRoute.vue
   |   |-- Login.vue
   |   |-- MeetingBegan.vue
   |   |-- Meters.vue
   |   |-- News.vue
   |   |-- Oss.vue
   |   |-- OssInfo.vue
   |   |-- OssResult.vue
   |   |-- OssVote.vue
   |   |-- Payment.vue
   |   |-- Polls.vue
   |   |-- Profile.vue
   |   |-- Register.vue
   |   |-- RequestConfirmation.vue
   |   |-- Requests.vue
   |   |-- Services.vue
   |   |-- Shop.vue
   |   |-- ShopMobile.vue
   |   |-- UserCart.vue
   |   |-- UserCartMobile.vue
   |-- plugins
   |   |-- axios.js
   |   |-- element.js
   |   |-- mask.js
   |   |-- perfect-scrollbar.js
   |   |-- vue-js-modal.js
   |-- router
   |   |-- index.js
   |   |-- middlewares.js
   |-- sass
   |   |-- _fonts.sass
   |   |-- _icons.sass
   |   |-- _mixins.sass
   |   |-- _variables.sass
   |   |-- components
   |   |   |-- form.sass
   |   |   |-- login-register.sass
   |   |-- main.sass
   |-- services
   |   |-- api.js
   |   |-- auth.service.js
   |   |-- base.service.js
   |   |-- common.js
   |   |-- constants.js
   |   |-- models.js
   |-- store
   |   |-- index.js
   |   |-- modules
   |   |   |-- account.js
   |   |   |-- additionalService.js
   |   |   |-- announcement.js
   |   |   |-- common.js
   |   |   |-- config.js
   |   |   |-- index.js
   |   |   |-- meter.js
   |   |   |-- news.js
   |   |   |-- oss.js
   |   |   |-- polls.js
   |   |   |-- request.js
```

#### <a name="structure-key" id="structure-key"></a> Ключевые моменты: [^](#top)

- [docs](/docs/) - Документация по проекту
- [public](/public/) - Статические ресурсы
  - [css](/public/css/) - Собранные стили (**TODO:** Избавиться. Вести все стили в `src/sass/`)
  - [fonts](/public/fonts/) - Шрифты и шрифтовые иконки
  - [js](/public/js/) - Собранные скрипты (**TODO:** Выяснить, что за скрипты там)
  - [libs](/public/libs/) - Подключаемые библиотеки (**TODO:** Выяснить, почему это существует тут)
  - [index.html](/public/index.html) - Индексный HTML
- [src](/src/) - Исходный код
  - [api](/src/api/) - API-слой для запросов на бэк
  - [components](/src/components/) - Компоненты Vue
  - [layouts](/src/layouts/) - Макеты страниц
  - [mixins](/src/mixins/) - Миксины для компонентов
  - [pages](/src/pages/) - Страницы
  - [plugins](/src/plugins/) - Плагины Vue
  - [router](/src/router/) - Правила роутинга
  - [sass](/src/sass/) - SASS-файлы препроцессора CSS
  - [services](/src/services/) - (**TODO:** ?)
  - [store](/src/store/) - Хранилище
  - [App.vue](/src/App.vue) - Индексный компонент Vue
  - [element-variables.scss](/src/element-variables.scss) - Стили библиотеки компонентов [Element](https://element.eleme.io/)
  - [main.js](/src/main.js) - Индексный скрипт
- [README.md](/README.md) - Документация

### <a name="components-struct" id="components-struct"></a> Структура компонентов Vue [^](#top)

**\*App.vue** - входная точка с компонентом роутера. В зависимости от текущего роута подгружается подходяший макет из `src/layouts`.

Всего макетов 5:

1. **Page**. Общий макет для всех страниц, включающий в себя компоненты **Header** и **Footer**.
1. **LoginRegisterLayout**. Макет для страниц авторизации: вход и регистрация. Подробно о ["Вход и регистрация"](login-registration.md).
1. **Header**. Макет "Шапка".
1. **Footer**. Макет "Подвал".
1. **EmptyLayout**. Макет "Пустой".

**App.vue** устанавливает css-переменные акцентного цвета из параметра конфигурации `color`, пришедшей с сервера (`Config/MobileAppSettings`):

- `--base-color` (в HASH-формате);
- `--base-color-rgb` (в RGB-формате).
  И генерирует другие параметры для работы.

**App.vue** является однофайловым компонентом и содержит еще в себе sass-стили для подложки модальных окнон и базового селектора макетов (.layout).

Роутер определяет, какой компонент страницы будет загружен из директории `src/pages`.

Верска компонентов ведется по методологии [БЭМ](https://ru.bem.info/methodology/html/) для лучшего понимания структуры документа.

[Документация "Компоненты"](components/index.md).

### <a name="style" id="style"></a> Стилизация [^](#top)

Стилизиция происходит посредством редактирования файлов sass в директории `src/sass`. Внутри нее:

- [main.sass](/src/sass/main.sass) - Головной файл, куда все подключается, и глобальные стили. Этот файл в свою очередь подключается к проекту в файле `src/main.js`.
- [\_fonts.sass](/src/sass/_fonts.sass) - Подключение и описание шрифтов из директории `public/fonts/` (**TODO:** Удалить).
- [\_icons.sass](/src/sass/_icons.sass) - Подключение и описание иконочного шрифта, описание самих иконок ([документация](fonts.md)).
- [\_mixins.sass](/src/sass/_mixins.sass) - Миксины SASS.
- [\_variables.sass](/src/sass/_variables.sass) - Переменные SASS.
- [components](/src/sass/components/) - Директория со стилями для компонентов, макетов и страниц ([БЭМ-блоки](https://ru.bem.info/methodology/css/)).

> **Стоит отметить**, что некоторые стили работают из файлов `public/css/main.css` и `public/css/min.css`, что не верно и должно в ближайшем будущем исправиться. Это приносит кое-какие конфликты и проблемы при верстке.

А так же некоторые однофаловые компоненты в себе тоже содержат и стили, и ссылки на стили в директории `src/sass`.

[Документация "Компоненты"](components/index.md).

### <a name="api" id="api"></a> API [^](#top)

> TODO:

### <a name="scripts" id="scripts"></a> Скриптинг [^](#top)

> TODO:

### <a name="fonts" id="fonts"></a> Шрифты [^](#top)

> TODO: Навести порядок с иконочным шрифтом и перенести его описание в папку с файлами шрифта.

Шрифты, как обычные так и иконочные, являются статическими ресурсами, поэтому находятся в директории `public/fonts`. В папке со шрифтами находится файл css, в котором ведется подключение файлов шрифта и их описание для дальнейшей работы. Он же потом поключается в головной файл sass - `src/sass/main.sass`.

Например, подключение шрифта "Inter" и его начертаний к проекту:

1. Скачать пак шрифта, например с [Google Fonts](https://fonts.google.com)
2. Конвертировать пак в пак web-шрифтов. Можно сделать это с помощью сервисов [Font Squirrel](https://www.fontsquirrel.com/tools/webfont-generator) или [Transfonter](https://transfonter.org).
3. Распаковать скаченный пак-архив и **ВАЖНО(!)** переименовать расширение файла стилей в `.scss`, если планируется подключать его к sass-файлу. Иначе компилятор будет ругаться на переносы, фигурные скобки и точки запятой.
4. Собственно подключить файл стилей:

```sass
@import "../../public/fonts/Inter/stylesheet"
```

## <a name="components" id="components"></a> Компоненты [^](#top)

Компоненты разделяются на три категории:

- **Макеты**. Компоненты (или еще т.н. "шаблоны"), которые подключаются к страницам для определения их типового вида.
- **Страницы**. Компоненты, которые есть пердставления страниц.
- **Компоненты представлений и макетов**. Компоненты, которые являются составляющими представлений и макетов.

`src/App.vue` - корневой компонент.

Отвечает за подключение того или иного макета, содержит компонент контенета модальных окон, компонент RouterView, задает глобальные параметры для работы приложения, устанавливает глобальные стили.

### <a name="layouts" id="layouts"></a> Макеты страниц [^](#top)

**Расположение**: `src/layouts`.

Всего макетов 4. Из них два для страниц. За подключение того или иного макета к странице отвечает корневой компонент `App.vue`.
