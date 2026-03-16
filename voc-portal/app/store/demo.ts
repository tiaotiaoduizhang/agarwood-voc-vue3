/**
 * pinia 的 setup（函数式）store并开启store
 * 参数1'demoStore' ：store 的唯一 id，用于 devtools、持久化 key 等标识。
 * 第 2 个参数（）=>{ ... },setup 函数
 * 第 3 个参数 :{ persist: ... } store 的配置项（这里是持久化插件的配置）
 * 解释：显式写了 localStorage() ，所以你的 store 会 落到 localStorage ；persist: true，回到 Nuxt 模块默认存储（通常是 cookies）
 */
export const useDemoStore = defineStore(
  'demoStore',
  () => {
    const count = ref<number>()
    const increment = () => {
      if (count.value) {
        count.value++
      } else {
        count.value = 1
      }
    }
    return {
      count,
      increment,
    }
  },
  {
    persist: {
      // 数据持久化到 localStorage
      storage: piniaPluginPersistedstate.localStorage(),
    },
  }
)
