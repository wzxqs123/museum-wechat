/*
 * @Author: Czy
 * @Date: 2024-09-19 18:29:18
 * @FilePath: /museum-wechat/src/store/search.ts
 *
 */
import { defineStore } from 'pinia'
import { ref, watch, Ref } from 'vue'
import { PosCityList } from '@/service/home/home.d'
import dayjs from 'dayjs'

export const useSearchStore = defineStore(
  'search',
  () => {
    // 酒店城市
    const hotelHistoryCity = ref<Partial<PosCityList[]>>([])
    const hotelCityInfo = ref<Partial<PosCityList>>({
      cityCode: '1010',
      cityName: '北京',
      longAddress: '北京',
      address: '北京',
      longitude: 116.724502, // 经度
      latitude: 39.905023, // 纬度
    })
    const hotelSearchKeyword = ref('') // 酒店搜索关键字
    const updateHotelHistory = (item: PosCityList) => {
      updateHistoryCity(item, hotelHistoryCity)
    }
    // 更新酒店搜索关键字
    const updateHotelSearchKeyword = (val: string) => {
      hotelSearchKeyword.value = val
    }
    // 景点城市
    const ticketHistoryCity = ref<Partial<PosCityList[]>>([])
    const ticketCityInfo = ref<Partial<PosCityList>>({
      cityCode: '110100',
      cityName: '北京',
    })
    const updateTicketHistory = (item: PosCityList) => {
      updateHistoryCity(item, ticketHistoryCity)
    }

    const updateHistoryCity = (cityInfo: PosCityList, data: Ref<Partial<PosCityList[]>>) => {
      const currentIndex = data.value.findIndex((item) => item.cityCode === cityInfo.cityCode)
      if (currentIndex === -1) {
        data.value.unshift(cityInfo)

        if (data.value.length > 6) {
          data.value.pop()
        }
      } else {
        // 已存在的换位置
        data.value.splice(currentIndex, 1)
        data.value.unshift(cityInfo)
      }
    }
    const resetHotelCityInfo = () => {
      hotelCityInfo.value = {
        cityCode: '1010',
        cityName: '北京',
        longAddress: '北京',
        address: '北京',
        longitude: 116.724502, // 经度
        latitude: 39.905023, // 纬度
      }
    }

    const hotelDateRange = ref({
      arrivalDate: dayjs().format('YYYY-MM-DD'),
      departureDate: dayjs().add(1, 'day').format('YYYY-MM-DD'),
    })
    const setHotelDateRange = (val: { arrivalDate: string; departureDate: string }) => {
      Object.assign(hotelDateRange.value, val)
    }
    return {
      // cityInfo,
      ticketHistoryCity,
      ticketCityInfo,
      updateTicketHistory,
      hotelHistoryCity,
      hotelCityInfo,
      updateHotelHistory,
      hotelDateRange,
      setHotelDateRange,
      resetHotelCityInfo,
      hotelSearchKeyword,
      updateHotelSearchKeyword,
    }
  },
  {
    persist: false,
  },
)
