<template>
  <section class="special-offers">
    <section-header title="Cпециальные предложения">
      <template v-slot:icon>
        <shopping-bag-icon class="icon" />
      </template>
    </section-header>

    <div v-if="items.length" class="special-offers__list">
      <div v-for="(item, i) in items" :key="`offers-${i}`" class="special-offers__item">
        <card
          :text="item.Name.replace(/\\n/g, '')"
          :preview="item.HasLogo ? item.LogoLink : false"
          :detail-link="{
            name: 'Shop',
            params: {
              id: item.ShopID,
              AdditionalServiceId: item.ID,
              type: item.ShopType,
              id_RequestType: item.id_RequestType,
              breadcrumbs: [
                {
                  text: `События`,
                  route: {
                    name: 'Home',
                  },
                },
                {
                  text: `${item.Name}`,
                  route: '',
                },
              ],
            },
            props: {},
          }"
          :card-like-link="true"
          class="special-offers__card"
        />
      </div>
    </div>

    <alert v-else type="warning"> Предложений нет </alert>
  </section>
</template>

<script>
import { ShoppingBagIcon } from '@vue-hero-icons/outline';
import SectionHeader from '@/components/pages/common/SectionHeader';
import Card from '@/components/ui/Card';
import Alert from '@/components/ui/Alert';

export default {
  name: 'SpecialOffersSection',

  components: {
    SectionHeader,
    ShoppingBagIcon,
    Card,
    Alert,
  },

  props: {
    items: {
      type: Array,
      required: false,
      default() {
        return [];
      },
    },
  },
};
</script>

<style lang="sass" scoped>
.special-offers__list
  display: flex
  flex-wrap: wrap

.special-offers__item
  flex:
    grow: 1
    shrink: 0
    basis: calc(100% / 4)
  max-width: calc(100% / 4)
  padding-left: calc(20px / 2)
  padding-right: calc(20px / 2)
  margin-bottom: 20px

  &:nth-child(1), &:nth-child(4n) + .special-offers__item
    padding-left: 0

  &:nth-child(4n)
    padding-right: 0

.special-offers__card
  height: 100%
</style>
