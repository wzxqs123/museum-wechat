<route lang="json5" type="page">
{
  style: { navigationBarTitleText: '搜索' },
}
</route>

<template>
  <view class="w-full h-[100vh] bg-[#ffffff]">
    <wd-search
      placeholder-left
      v-model="searchKeyword"
      :placeholder="isSearchHotel ? '酒店/关键字' : '景点/门票/关键字'"
      custom-class="!px-[32rpx] !pt-[32rpx] !pb-[40rpx] pos-sticky top-0"
      cancel-txt="搜索"
      @change="onSearch"
    >
      <template #suffix>
        <view
          class="ml-[24rpx] px-[26rpx] h-[64rpx] leading-[64rpx] font-500 text-[28rpx] rounded-[36rpx] bg-[var(--wot-color-theme)] text-[#ffffff]"
          @click="handleSearch"
        >
          搜索
        </view>
      </template>
    </wd-search>

    <view v-if="searchKeywordList?.length > 0 && !searchLoading && !isInitPage">
      <view class="flex justify-between items-center px-[32rpx] mb-[28rpx]">
        <text class="font-bold text-[#333333] text-[26rpx]">历史搜索</text>
        <image
          @click="handleRemoveHistory"
          class="w-[36rpx] h-[36rpx]"
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/trash-can.svg"
          mode="scaleToFill"
        />
      </view>
      <view class="flex flex-wrap px-[32rpx] gap-x-[16rpx] gap-y-[16rpx]">
        <view
          v-for="(item, index) in searchKeywordList"
          :key="index"
          class="bg-[#f7f7f7] color-[#666666] text-[24rpx] px-[24rpx] py-[20rpx] rounded-[34rpx] break-all"
          @click="
            () => {
              if (searchType === 'hotel') {
                searchFun(item)
              } else {
                searchTicketFun(item)
              }
            }
          "
        >
          {{ item }}
        </view>
      </view>
    </view>

    <view class="text-center pt-[48rpx]" v-if="searchLoading">
      <wd-loading color="#00D7E5" />
      <view class="text-[#999999] text-[24rpx] mt-[20rpx]">加载中...</view>
    </view>

    <view
      class="pt-[180rpx] text-center"
      v-if="searchResult.length === 0 && ticketLists.length === 0 && !searchLoading && isInitPage"
    >
      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/search-empty.svg"
        mode="scaleToFill"
        class="w-[230rpx] h-[190rpx]"
      />
      <view class="text-[28rpx] text-[#999999] font-normal text-center mt-[24rpx]">
        未查询到相关数据
      </view>
    </view>

    <view>
      <view
        class="bg-[#F2F7FA] px-[32rpx] py-[10rpx] text-[22rpx]"
        v-if="isSearchHotel && searchResult.length > 0"
      >
        当前目的地及周边查询结果（酒店起价为参考价）
      </view>
      <wd-cell-group border>
        <template v-if="searchType === 'hotel'">
          <wd-cell
            clickable
            v-for="(searchItem, idx) in searchResult"
            :key="idx"
            @click="selectHotel(searchItem)"
          >
            <template #icon>
              <image
                src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/search-ticket.png"
                class="w-[34rpx] h-[34rpx] mt-[6rpx] mr-[16rpx]"
                mode="scaleToFill"
              />
            </template>
            <template #title>
              <view class="text-[var(--wot-color-theme)] text-[26rpx]">{{ searchItem?.name }}</view>
            </template>
            <template #label>
              <view>
                <text class="show-divider">
                  {{ searchItem?.score ? `${searchItem?.score}` : '' }}
                </text>
                <text class="text-[#999999] text-[22rpx]">{{ searchItem?.address }}</text>
              </view>
            </template>
            <template>
              <view class="text-[#999999] text-[22rpx] flex items-baseline justify-end">
                <view class="text-[#FF7F36]">￥{{ searchItem.lowRate }}</view>
                起
              </view>
            </template>
          </wd-cell>
        </template>
        <template v-else>
          <wd-cell
            clickable
            v-for="(searchItem, idx) in ticketLists"
            :key="idx"
            @click="goTicketDetail(searchItem)"
          >
            <template #icon>
              <image
                src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/search-ticket.png"
                class="w-[34rpx] h-[34rpx] mt-[6rpx] mr-[16rpx]"
                mode="scaleToFill"
              />
            </template>
            <template #title>
              <view class="text-[var(--wot-color-theme)] text-[26rpx]">{{ searchItem?.name }}</view>
            </template>
            <template #label>
              <view>
                <text class="show-divider">
                  {{ searchItem?.genericGrade ? `${searchItem?.genericGrade}` : '暂无评分' }}
                </text>
                <text class="text-[#999999] text-[22rpx]">{{ searchItem?.cityName }}</text>
              </view>
            </template>
            <template>
              <view class="text-[#999999] text-[22rpx]">
                {{ !searchItem.lowPrice ? '免费' : `￥${searchItem.lowPrice}起` }}
              </view>
            </template>
          </wd-cell>
        </template>
      </wd-cell-group>
    </view>
    <wd-gap safe-area-bottom height="0" bgColor="#fff"></wd-gap>
  </view>
</template>

<script lang="ts" setup>
import { useMessage } from 'wot-design-uni'
import { SEARCH_HOTEL_KEYWORD_LIST, SEARCH_TICKET_KEYWORD_LIST } from '@/utils/common'
import { SearchKeyWordHotel, SearchScenicList } from '@/service/home/home'
import { useSearchStore, useUserStore } from '@/store'
import { useDebounce } from '@/utils/index'
import { navigateTo } from '@/utils/navigateTo'
import { IVagueScenic } from '@/service/home/home.d'

const isLogined = computed(() => useUserStore()?.isLogined ?? false) // 是否登录
const searchType = ref<'ticket' | 'hotel'>('hotel')
const isSearchHotel = computed(() => searchType.value === 'hotel')
const isSearchTicket = computed(() => searchType.value === 'ticket')
const searchStorageKey = computed(() => {
  if (isSearchHotel.value) return SEARCH_HOTEL_KEYWORD_LIST
  if (isSearchTicket.value) return SEARCH_TICKET_KEYWORD_LIST
  return SEARCH_HOTEL_KEYWORD_LIST
})
const message = useMessage()
const searchKeyword = ref('') // 搜索框v-model
const searchKeywordList = ref([])
const currentCategoryId = ref<string>('')

const searchLoading = ref(false) // 搜索loading
const searchResult = ref([]) // 搜索结果
const isInitPage = ref(false) // 是否初始化页面
const ticketLists = ref<IVagueScenic[]>([])

const query = defineProps<{ type?: 'ticket' | 'hotel'; categoryId?: string; pageUrl: string }>()

onMounted(() => {
  if (query.type) {
    searchType.value = query.type
  }
  currentCategoryId.value = query.categoryId ?? ''
})

watch(
  searchStorageKey,
  (value) => {
    searchKeywordList.value = uni.getStorageSync(value) ?? []
  },
  {
    immediate: true,
  },
)

const handleSearch = (e) => {
  const trimKeyword = searchKeyword.value && searchKeyword.value.trim()
  if (!trimKeyword) {
    return
  }
  if (!isInitPage.value) {
    isInitPage.value = true
  }
  saveHistoryKeyword()
  if (searchType.value === 'ticket') {
    navigateTo('/pages-sub/scenic-activity/index', {
      id: currentCategoryId.value || '99',
      name: trimKeyword,
    })
  } else {
    useSearchStore().updateHotelSearchKeyword(trimKeyword)
    if (query.pageUrl) {
      navigateTo(query.pageUrl)
    } else {
      uni.navigateBack()
    }
  }
}
// 节流搜索
const onSearch = useDebounce((e) => {
  const trimKeyword = e.value && e.value.trim()
  if (!trimKeyword) {
    searchResult.value = []
    ticketLists.value = []
    return
  }
  if (searchType.value === 'hotel') {
    searchFun()
  } else {
    searchTicketFun()
  }
}, 1000)

const searchFun = (params?: string) => {
  searchLoading.value = true
  if (!isInitPage.value) {
    isInitPage.value = true
  }
  if (params) {
    searchKeyword.value = params
  }

  const queryText = params ?? searchKeyword.value
  const trimKeyword = queryText && queryText.trim()
  if (!trimKeyword) {
    return
  }
  SearchKeyWordHotel({
    cityId: useSearchStore().hotelCityInfo?.cityCode,
    queryText: trimKeyword,
  })
    .then((res) => {
      searchResult.value = res.rows || []
    })
    .finally(() => (searchLoading.value = false))
}

const searchTicketFun = (params?: string) => {
  searchLoading.value = true
  if (!isInitPage.value) {
    isInitPage.value = true
  }
  if (params) {
    searchKeyword.value = params
  }
  const queryText = params ?? searchKeyword.value
  const trimKeyword = queryText && queryText.trim()
  if (!trimKeyword) {
    return
  }
  SearchScenicList({ name: trimKeyword, cityCode: useSearchStore().ticketCityInfo?.cityCode })
    .then((res) => {
      ticketLists.value = res.rows ?? []
    })
    .finally(() => (searchLoading.value = false))
}

/**
 * 保存历史搜索记录
 */
function saveHistoryKeyword(keyWord?: string) {
  const newKeyWord = keyWord ?? searchKeyword.value

  let curKeywordList = uni.getStorageSync(searchStorageKey.value) || []
  const findKeywordIndex = Array.from(curKeywordList).findIndex((item) => item === newKeyWord)
  if (findKeywordIndex !== -1) {
    // 删除原有的记录
    curKeywordList.splice(findKeywordIndex, 1)
  }
  // 添加到第一个
  curKeywordList.unshift(newKeyWord)
  curKeywordList = curKeywordList.slice(0, 10)
  console.log('保存的', curKeywordList)

  uni.setStorageSync(searchStorageKey.value, curKeywordList)
}

const handleRemoveHistory = () => {
  message
    .confirm({
      msg: '确定清除历史记录？',
      title: '提示',
    })
    .then(() => {
      uni.removeStorageSync('searchHistory')
      searchKeywordList.value = []
    })
}

const selectHotel = (searchItem) => {
  if (isLogined.value) {
    saveHistoryKeyword(searchItem.name)
    navigateTo('/pages-sub/hotel/hotel-detail/index', {
      hotelId: searchItem?.hotelId,
      review: JSON.stringify(searchItem?.review),
    })
  } else {
    goLoginPage()
  }
}

const goTicketDetail = (searchItem) => {
  saveHistoryKeyword(searchItem.name)
  uni.navigateTo({
    url: `/pages/scenic-spot-details/index?id=${searchItem.id}&categoryId=${searchItem.categoryId}`,
  })
}
// 登录页
const goLoginPage = () => {
  uni.navigateTo({ url: '/pages/login/index' })
}
</script>

<style lang="scss" scoped>
.show-divider {
  position: relative;
  display: inline-block;
  padding-right: 16rpx;
  margin-right: 16rpx;
  font-size: 24rpx;
  color: #999999;
  &::after {
    position: absolute;
    top: 27%;
    right: 0;
    width: 1px;
    height: 46%;
    content: '';
    background: #999999;
  }
}

:deep(.wd-search__input) {
  height: 64rpx !important;
  border-radius: 36rpx !important;
}
:deep(.wd-search__cover) {
  height: 64rpx !important;
  border-radius: 36rpx !important;
}

:deep(.wd-cell__title) {
  width: 400rpx !important;
}
</style>
