<template>
  <div :class="['preloader', { 'preloader--hide': !loading }]">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
      style="margin: auto; background: rgb(255, 255, 255); display: block; shape-rendering: auto"
      width="200px"
      height="200px"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid"
    >
      <circle
        cx="50"
        cy="50"
        r="32"
        stroke-width="8"
        stroke="#fe5000"
        stroke-dasharray="50.26548245743669 50.26548245743669"
        fill="none"
        stroke-linecap="round"
      >
        <animateTransform
          attributeName="transform"
          type="rotate"
          repeatCount="indefinite"
          dur="1s"
          keyTimes="0;1"
          values="0 50 50;360 50 50"
        />
      </circle>
    </svg>
  </div>
</template>

<script>
export default {
  name: 'preloader',

  data() {
    return {
      loading: true,
    };
  },

  created() {
    console.log('--- created hook ---');
    document.addEventListener('DOMContentLoaded', () => {
      console.log('--- load event ---');
      this.loading = false;
    });
  },
};
</script>

<style lang="sass" scoped>
@import "../../sass/variables"

.preloader
  display: flex
  justify-content: center
  align-items: center
  width: 100%
  height: 100vh
  position: fixed
  top: 0
  left: 0
  z-index: 1000
  background: $cBgMain

  &--hide
    display: none
</style>
