// TODO - Когда все поля будут переведены на компонент FormBoxInput,
// то перенести миксин в компонет!

console.log('--- form mixin ---');
export default {
  methods: {
    /**
     * Переключает значение параметра prop на value
     * \+ устанавливает/снимает фокус на поле ввода.
     * Value задается внутри метода так как для каждого обработчика
     * он жестко задан.
     *
     * @param {string} prop - Название свойства компонента.
     * @param {string} ref - Название поля, которому необходимо установить/снять фокус.
     */
    toggleFieldFocus(ref) {
      const setParams = (value, eventName = false) => {
        if (eventName === 'clickout') {
          console.warn('--- toggleFieldFocus method | setParams function ---');
          // console.warn('oldValue:', this[prop])
          console.warn('newValue:', value);
          console.warn('eventName:', eventName);
        } else {
          console.log('--- toggleFieldFocus method | setParams function ---');
          // console.log('oldValue:', this[prop])
          console.log('newValue:', value);
          console.log('eventName:', eventName);
        }

        // if (this[prop] !== value) {
        // this[prop] = value;

        // Установка/снятие фокуса на поле ввода
        if (typeof ref !== 'undefined') {
          this.$nextTick(() => {
            if (value) {
              this.$refs[ref].focus();
              console.log(ref + ' is focused');
            } else {
              this.$refs[ref].blur();
              console.log(ref + ' is unfocused');
            }
          });
        }
        // }
      };

      // Устрановка/снятие фокуса на обертке поля (имитация)
      // Необходимо, если был произведен фокус по клавише "Tab"
      // if (typeof ref !== 'undefined') {
      //   console.log('-- Elements --');
      //   this.$nextTick(() => {
      //     ['focus', 'focusin'].map((event) => {
      //       this.$refs[ref].addEventListener(event, () => {
      //         this[prop] = true;
      //         console.log('ref:', ref, 'prop:', prop, 'are focused')
      //       });
      //     });
      //     ['blur', 'focusout'].map((event) => {
      //       this.$refs[ref].addEventListener(event, () => {
      //         this[prop] = false;
      //         console.log('ref:', ref, 'prop:', prop, 'are unfocused')
      //       });
      //     });
      //   });
      // }

      return {
        click: () => setParams(true, 'click'),
        clickout: () => setParams(false, 'clickout'),
      };
    },

    toggleInputFocus(prop) {
      const setParams = (value, eventName = false) => {
        console.log('--- toggleInputFocus method | setParams function ---');
        console.log('oldValue:', this[prop]);
        console.log('newValue:', value);
        console.log('eventName:', eventName);
        // console.log('ref:', ref)

        if (this[prop] !== value) {
          this[prop] = value;
        }
      };

      return {
        focus: () => setParams(true, 'focus'),
        blur: () => setParams(false, 'blur'),
      };
    },
  },
};
