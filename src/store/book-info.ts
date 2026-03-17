import { defineStore } from 'pinia'
import { ref } from 'vue'
import { ProductInfo } from '@/service/product/product.d'
import { PackageInfo } from '@/service/package-select/package-select.d'

export const useBookInfo = defineStore('bookInfo', () => {
  const packageInfo = ref<Partial<PackageInfo>>({
    skuId: '', // 产品skuId
  })
  const productDetail = ref<Partial<ProductInfo>>({}) // 产品详情
  const scenicName = ref('') // 景区名称

  const setPackageInfo = (val: Partial<PackageInfo>) => {
    Object.assign(packageInfo.value, val)
  }
  const setProductDetail = (val: Partial<ProductInfo>) => {
    Object.assign(productDetail.value, val)
  }

  return {
    packageInfo,
    productDetail,
    scenicName,
    setPackageInfo,
    setProductDetail,
  }
})
