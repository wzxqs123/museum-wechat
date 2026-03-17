/*
 * @Author: Czy
 * @Date: 2024-09-18 13:44:22
 * @FilePath: /museum-wechat/src/store/sys.ts
 *
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useSearchStore } from '@/store'
import { adCodeConvert } from '@/service/platform-city'
import { PosCityList } from '@/service/home/home.d'

export const useSysStore = defineStore(
  'sys',
  () => {
    const authorizationPopup = ref<boolean>(false)
    const searchKeyWord = ref<string>('北京故宫博物馆') // 搜索框文字
    const setKeyWord = (val?: string) => {
      searchKeyWord.value = val || '北京故宫博物馆'
    }
    const photoWallList = ref<any>([]) // 照片墙
    const roomImageList = ref<any>([]) // 房型图片
    // 获取到的定位信息 默认北京
    const isShowTabbar = ref<boolean>(true) // 是否显示tabbar

    const scenicTypeArr = ref<any>([]) // 景点分类列表

    const getFuzzyLocation = (onlyReturn?: boolean) => {
      return new Promise<PosCityList>((resolve) => {
        uni.getLocation({
          type: 'wgs84',
          success: (res) => {
            console.log('定位最终', res)

            const amapKey = '8954b00d470c027251aeb0d7c58db47a' // 替换为你的高德地图API Key
            const url = `https://restapi.amap.com/v3/geocode/regeo?key=${amapKey}&location=${res.longitude},${res.latitude}`

            uni.request({
              url,
              success: async (response: any) => {
                if (response.data && response.data.regeocode) {
                  const city = response.data.regeocode.addressComponent.city
                  const address = city
                    ? `${response.data.regeocode.addressComponent.city},${response.data.regeocode.addressComponent.township}`
                    : response.data.regeocode.addressComponent?.country

                  const { data } = await adCodeConvert({
                    adCode: response.data.regeocode.addressComponent.adcode,
                    platformCode: 'ELONG',
                  })
                  if (data) {
                    const hotelItem = {
                      cityCode: data?.cityId || '',
                      cityName:
                        response.data.regeocode.addressComponent?.city ??
                        response.data.regeocode.addressComponent?.country,
                      longitude: res.longitude,
                      latitude: res.latitude,
                      longAddress: response.data.regeocode.formatted_address,
                      address,
                      adCode: data?.adCode || '',
                      cityId: data?.cityId || '',
                    }
                    if (!onlyReturn) {
                      useSearchStore().hotelCityInfo = hotelItem
                      useSearchStore().ticketCityInfo = {
                        cityCode: data?.adCode || '',
                        cityName:
                          response.data.regeocode.addressComponent?.city ??
                          response.data.regeocode.addressComponent?.country,
                      }
                    }
                    resolve(hotelItem)
                  }
                }
              },
              fail: (error) => {
                console.error('获取城市信息失败：', error)
                uni.showToast({
                  icon: 'none',
                  title: `获取城市信息失败`,
                })
              },
            })
          },
          fail: (err) => {
            console.error('获取位置失败：', err)
            uni.showToast({
              icon: 'none',
              title: `获取定位失败,请打开手机定位权限`,
            })
          },
        })
      })
    }

    const fetchUserLocation = (onlyReturn?: boolean) => {
      // 检查授权状态
      return new Promise<PosCityList>((resolve, reject) => {
        uni.getSetting({
          success: (res) => {
            console.log('res.authSetting', res.authSetting)

            if (!res.authSetting['scope.userLocation']) {
              console.log('进来未授权')

              // 未授权，请求授权
              uni.authorize({
                scope: 'scope.userLocation',
                success: () => {
                  // 授权成功，获取位置
                  console.log('成功授权*****')

                  getFuzzyLocation(onlyReturn)
                    .then((res) => {
                      resolve(res)
                    })
                    .catch(reject)
                },
                fail: () => {
                  useSearchStore().resetHotelCityInfo()
                  authorizationPopup.value = true
                  // 不再抛出错误，改为记录日志或提示用户
                  console.warn('用户拒绝授权获取位置信息')
                  uni.showToast({
                    icon: 'none',
                    title: '您已拒绝授权获取位置信息，请手动选择城市',
                  })
                  reject(new Error('用户拒绝授权'))
                },
              })
            } else {
              // 已授权，直接获取位置
              getFuzzyLocation(onlyReturn)
                .then((res) => {
                  resolve(res)
                })
                .catch(reject)
            }
          },
          fail: (err) => {
            console.error('获取设置失败：', err)
            reject(new Error('获取设置失败'))
          },
        })
      })
    }
    return {
      searchKeyWord,
      setKeyWord,
      isShowTabbar,
      fetchUserLocation,
      scenicTypeArr,
      photoWallList,
      roomImageList,
      authorizationPopup,
    }
  },
  {
    persist: false,
  },
)
