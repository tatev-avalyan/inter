<template>
  <main class="main-content">
    <div class="meeting-owners_section">
      <div class="container">
        <div class="main-title">
          <small class="top-text">Добро пожаловать в информационную систему:</small>
          «Системы управления: Собрания собственников»
        </div>
        <div class="meeting-owners_top-box">
          <div class="unified-box unified-box_mod">
            <form action="#" class="sign-in_form" style="visibility: hidden">
              <div class="form-group">
                <label class="form-label"
                  ><span class="glipf-placeholder"
                    ><span class="path1"></span><span class="path2"></span><span class="path3"></span
                    ><span class="path4"></span><span class="path5"></span><span class="path6"></span
                    ><span class="path7"></span></span
                  >Введите ваш адрес</label
                >
                <input type="text" class="form-control" placeholder="Улица Мира дом 1" />
              </div>
              <div class="sign-in_hidden-text">
                <div class="row">
                  <span class="desc-text">
                    <span class="red-color">К сожалению вашему дому недоступны возможности системы.</span> Если вы
                    хотите принимать решения по управлению общим иммущиством при помощи нашего приложения, нажмите
                    кнопку «Подробнее»
                  </span>
                  <a href="" class="main-btn">Подробнее</a>
                </div>
              </div>
              <p class="text"><strong>Для доступа в систему</strong> обратитесь к администратору или введите:</p>
              <div class="form-group">
                <label class="form-label"
                  ><span class="glipf-placeholder"
                    ><span class="path1"></span><span class="path2"></span><span class="path3"></span
                    ><span class="path4"></span><span class="path5"></span><span class="path6"></span
                    ><span class="path7"></span></span
                  >Номер помещения</label
                >
                <input type="text" class="form-control" placeholder="Улица Мира дом 1" />
              </div>
              <div class="form-group">
                <label class="form-label"
                  ><span class="glipf-phone-2"></span>Номер телефона из заявления о доступе</label
                >
                <input type="tel" class="form-control" placeholder="+7 999 123 45 67" />
              </div>
              <div class="text-center">
                <input type="submit" class="main-btn sign-in_form-submit" value="Войти" />
              </div>
            </form>
          </div>
          <div class="meeting-owners_box-right">
            <div class="section-title">Контакты вашей УК или ТСЖ:</div>
            <span class="name_your-uk">УК СИБИРСКИЙ АЛЬЯНС</span>
            <a href="tel:+79229823333" class="phone-number_your-uk">
              <span class="glipf-phone"></span>+7 3852 572 350
            </a>
            <ul class="mobile-applications">
              <li>
                <a
                  href="https://apps.apple.com/ru/app/%D1%83%D0%BA-%D1%81%D0%B8%D0%B1%D0%B8%D1%80%D1%81%D0%BA%D0%B8%D0%B9-%D0%B0%D0%BB%D1%8C%D1%8F%D0%BD%D1%81/id1476223562"
                  ><img :src="resolveUrl('/img/static/application/01.svg')" alt="alt"
                /></a>
              </li>
              <li>
                <a href="https://play.google.com/store/apps/details?id=sys_rom.ru.sib_aliance_uk_app"
                  ><img :src="resolveUrl('/img/static/application/02.svg')" alt="alt"
                /></a>
              </li>
            </ul>
          </div>
        </div>
        <!-- end meeting-owners_top-box -->
        <div class="advantages_our-service_box">
          <div class="section-title_mod">Некоторые преимущества нашего сервиса:</div>
          <span class="section-subtitle"
            >Каждый собственник МКД в праве излагать свою волю и влиять на принятые решения —теперь это просто и
            доступно!</span
          >
          <div class="row">
            <div class="col-lg-8">
              <div class="row">
                <div class="col-md-4">
                  <div class="advantages-item">
                    <span class="advantages-item_icon glipf-clock-3"></span>
                    <span class="advantages-item_title">Экономим время</span>
                    <p>
                      Приняв на очном собрание повестку дня по теме «Переход на заочный способ голосование» все
                      собственники МКД смогут голосовать при помощи мобильного приложения, что займёт 5–10 мин вашего
                      времени.
                    </p>
                  </div>
                </div>
                <div class="col-md-4">
                  <div class="advantages-item">
                    <span class="advantages-item_icon glipf-cvorum"></span>
                    <span class="advantages-item_title">Собираем кворум</span>
                    <p>
                      Сиcтема позволяет информировать пользователей о события и статусах запланированного ОСС при;помощи
                      смс и pysh уведомлений что позволяет собственникам быстро и вовремя принемать решения.
                    </p>
                  </div>
                </div>
                <div class="col-md-4">
                  <div class="advantages-item">
                    <span class="glipf-hamer advantages-item_icon"
                      ><span class="path1"></span><span class="path2"></span><span class="path3"></span
                      ><span class="path4"></span><span class="path5"></span><span class="path6"></span
                      ><span class="path7"></span
                    ></span>
                    <span class="advantages-item_title">Всё по закону</span>
                    <p>
                      Над системаой трудулись лучшие специалисты своего дела: юристы, проектирвщики, программисты и
                      дизайнеры, которые общими силами упаковали Желищшый кодес РФ в удобное мобильное приложение.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-lg-4">
              <div class="document-box unified-box">
                <div class="section-title">Документы и правила</div>
                <ul class="document-list">
                  <li>
                    <span class="glipf-pdf"></span>
                    <a href="" class="document-list_download-btn"
                      >Повестка вопросов для принятия заочного (онлайн) способа голосования. pdf</a
                    >
                  </li>
                  <li>
                    <span class="glipf-pdf"></span>
                    <a href="" class="document-list_download-btn"
                      >Правила доступа и использования информационной системы. pdf</a
                    >
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div class="section-title">
            <span class="glipf-info"></span>Проводим юридически значимые собрания собственников в многоквартироных домах
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script>
export default {
  name: 'MeetingBegan',
};
</script>

<style scoped></style>
