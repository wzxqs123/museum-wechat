<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '登录账号',
  },
}
</route>

<template>
  <view
    class="w-screen h-screen box-top"
    v-if="
      !authData ||
      authData?.state === ChannelAuthStatus.WAIT ||
      authData?.state === ChannelAuthStatus.TIME_OUT
    "
  >
    <view class="text-[#0F2959] font-800 text-2xl text-center mb-[16rpx] pt-[32rpx]">
      登录{{ useBookInfo().scenicName }}账号
    </view>
    <view class="text-[#0F2959] text-[22rpx] text-center mb-[32rpx] line-height-[44rpx]">
      为了遵循各平台的规范及法律法规要求
      <br />
      确保我们景区的游览环境的安全性与合法性
      <br />
      需要使用合法账号进行预约
    </view>
    <view class="pt-[80rpx] pb-[30rpx] box-mid rounded-[40rpx] mx-[40rpx] relative">
      <view class="login-tag absolute -top-[16rpx]">登录账号</view>

      <!-- <view class="font-bold text-lg text-center mb-[40rpx]">长按保存二维码 开通人工通道</view> -->
      <view class="mx-auto flex items-center justify-center mb-[20rpx] mt-[80rpx]">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/confirm.png"
          class="h-[26rpx] w-[26rpx] mr-[6rpx] align-middle"
        />
        <view class="inline-block align-middle color-[#5BB4E8]">已通过安全验证，可放心扫码</view>
      </view>

      <view class="mb-[40rpx] text-center h-[150px] w-[150px] mx-auto relative">
        <canvas
          ref="codeRef"
          id="qrcode"
          canvas-id="qrcode"
          style="position: absolute; top: -10000px; width: 150px; height: 150px"
        ></canvas>
        <view v-for="(row, rowI) in modules" :key="rowI" style="display: flex; flex-direction: row">
          <view v-for="(col, colI) in row" :key="colI">
            <view
              v-if="col.isBlack"
              :style="{
                width: `${150 / modules.length}px`,
                height: `${150 / row.length}px`,
                backgroundColor: 'black',
              }"
            >
              <!-- 黑色码点 -->
            </view>
            <view
              v-else
              :style="{
                width: `${150 / modules.length}px`,
                height: `${150 / row.length}px`,
                backgroundColor: 'white',
              }"
            >
              <!-- 白色码点 -->
            </view>
          </view>
        </view>
        <view
          v-if="showRefresh"
          class="h-[170px] w-[170px] absolute top-0 left-0 bg-[rgba(0,0,0,0.3)] translate-x-[-20rpx] translate-y-[-20rpx]"
          @click="handleFresh"
        >
          <view
            class="bg-[#fff] rounded-[50%] w-[60px] h-[60px] flex items-center justify-center absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
          >
            <image
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/crowdsource-wechat/refresh.png"
              class="h-[40px] w-[40px]"
            />
          </view>
          <view
            class="text-white text-xs text-center absolute top-[80%] left-[50%] translate-x-[-50%]"
          >
            已失效请刷新
          </view>
        </view>
        <view
          v-show="modules.length === 0 && !showRefresh"
          class="h-[150px] w-[150px] flex items-center justify-center absolute top-0 left-0 border-[2rpx] border-solid border-cyan-100 rounded-[4rpx]"
        >
          <canvas v-show="!showToastFlag" id="lottie" type="2d" class="lottie" />
          <view class="text-xs absolute bottom-[6rpx] w-[150px] text-center">请耐心等待</view>
        </view>
      </view>
      <view class="text-center text-xs">
        <wd-button
          custom-class="mt-4 mb-4 !w-520rpx !h-80rpx !text-lg !bg-[#5BB4E8]"
          @click="onSave"
          icon="download"
          :disabled="modules.length === 0 || showRefresh"
        >
          保存到相册
        </wd-button>
      </view>
    </view>

    <view class="w-auto mx-[32rpx] bg-white mt-[24rpx]">
      <wd-grid :gutter="10" :column="3">
        <wd-grid-item use-slot v-for="item in scanCodeMessage" :key="item.icon">
          <!-- <view
            class="h-[60rpx] w-[60rpx] p-[20rpx] flex items-center justify-center m-auto rounded-[50%] bg-[#d2effd]"
          > -->
          <image :src="item.icon" class="h-[72rpx] w-[72rpx] block m-auto" />
          <!-- </view> -->
          <view class="mb-[6rpx] mt-[16rpx] text-center color-[#999999]">{{ item.title }}</view>
        </wd-grid-item>
      </wd-grid>
    </view>
  </view>
  <view v-else class="px-[60rpx]">
    <image
      :src="authData.wechatHeaderUrl"
      class="h-[160rpx] w-[160rpx] rounded-[24rpx] block mx-auto mb-[20rpx] mt-[80rpx]"
    />
    <view class="text-center text-lg mb-[40rpx]">{{ authData.wechatNickname }}</view>
    <wd-gap bg-color="#00000026" height="2rpx"></wd-gap>
    <template v-if="authData?.state === ChannelAuthStatus.SUCCESS">
      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/bh/on-line.png"
        class="h-[80rpx] w-[80rpx] block block mx-auto mb-[40rpx] mt-[30rpx]"
      />
      <view class="text-center my-[40rpx] text-base font-bold">授权成功</view>
      <view class="text-center mb-[40rpx] text-black/[0.45] mb-[80rpx] text-sm">
        获取你的信息(头像，信息等)
      </view>
      <wd-button size="large" :round="false" @click="goBack" block>返回</wd-button>
    </template>
    <template v-else>
      <view class="h-[80rpx] w-[80rpx] mx-auto mb-[40rpx] mt-[30rpx]">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/bh/freeze.png"
          class="h-[80rpx] w-[80rpx] block"
        />
      </view>
      <view class="text-center my-[40rpx] text-base font-bold">授权失败</view>
      <view class="text-center text-sm mb-[40rpx] text-black/[0.45] mb-[80rpx]">
        请使用当前小程序登录微信进行扫码授权
      </view>
      <wd-button size="large" :round="false" @click="goBack" block type="error">返回</wd-button>
    </template>
  </view>

  <wd-overlay :show="showToastFlag" :zIndex="101">
    <view class="w-screen h-screen flex justify-center items-center !z-[199] flex-col">
      <view v-if="guideStep == 0" class="flex flex-col justify-center items-center pt-0">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/btnGuide1.png"
          mode="aspectFit"
          class="w-[526rpx] h-[292rpx] mb-[214rpx] rounded-[20rpx] mt-[390rpx]"
        />

        <wd-button
          block
          custom-class="!h-80rpx !w-150rpx  !text-lg !bg-[transparent] !text-[white] !border-[white]"
          @click="guideStep = 1"
          plain
        >
          下一步
        </wd-button>
      </view>
      <view v-if="guideStep == 1" class="flex flex-col justify-center items-center">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/sfArtificialChannel1.gif"
          mode="aspectFit"
          class="w-[480rpx] h-[1024rpx] mb-2 !rounded-[30rpx]"
        />
        <text class="color-[white] mb-6">2.关闭小程序</text>
        <wd-button
          block
          custom-class="!h-80rpx !w-150rpx  !text-lg !bg-[transparent] !text-[white] !border-[white]"
          @click="guideStep = 2"
          plain
        >
          下一步
        </wd-button>
      </view>
      <view v-if="guideStep == 2" class="flex flex-col justify-center items-center">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/sfArtificialChannel2.gif"
          mode="aspectFit"
          class="w-[480rpx] h-[1024rpx] mb-2 !rounded-[30rpx]"
        />
        <text class="color-[white] mb-6">3.打开扫一扫 扫码授权</text>
        <!-- <wd-button block custom-class="!h-80rpx !w-500rpx  !text-lg" @click="onKonw">
          我已知晓
        </wd-button> -->

        <wd-button
          block
          custom-class="!h-80rpx !w-150rpx  !text-lg !bg-[transparent] !text-[white] !border-[white]"
          @click="onKonw"
          plain
        >
          我已知晓
        </wd-button>
      </view>
    </view>
  </wd-overlay>
  <customer-fab />
  <!-- <wd-calendar
    label="自定义展示"
    type="date"
    v-model="value"
    :display-format="displayFormat"
    :inner-display-format="innerDisplayFormat"
    :formatter="formatter"
    @confirm="handleConfirm"
  /> -->
</template>

<script lang="ts" setup>
// import { StatusScanCodeRes } from '@/service/artificial-channel/index.d'
import { getAuthStatus, Reservation } from '@/service/user/user'
import { getArtificialScanCode } from '@/service/order/order'
import { ProductInfo } from '@/service/product/product.d'

import { AuthStatus, ChannelAuthStatus } from '@/service/user/user.d'
import { useToast, dayjs } from 'wot-design-uni'
import UQRCode from 'uqrcodejs'
import { useUserStore, useBookInfo } from '@/store'
import lottie from 'lottie-miniprogram'
// import waitJson from 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/wait.json'
import { getCurrentInstance } from 'vue'

enum StatusScanCodeRes {
  WAIT = 0, // 等待
  SUCCESS = 1, // 成功
  TIME_OUT = 2, // 超时
}

const value = ref<any>('')
const { updateBaseInfoData } = useUserStore()

const displayFormat = (value) => {
  return dayjs(value[0]).format('YY年MM月DD日') + ' - ' + dayjs(value[1]).format('YY年MM月DD日')
}
const formatter = (day) => {
  const date = new Date(day.date)
  const now = new Date()
  const year = date.getFullYear()
  const month = date.getMonth()
  const da = date.getDate()
  const nowYear = now.getFullYear()
  const nowMonth = now.getMonth()
  const nowDa = now.getDate()

  if (year === nowYear && month === nowMonth && da === nowDa) {
    day.topInfo = '今天'
  }

  if (month === 9 && da === 18) {
    day.bottomInfo = '￥198.0'
  }

  if (month === 9 && da === 17) {
    day.bottomInfo = '已约满'
    day.bottomColor = '#ED0715'
  }

  return day
}
const innerDisplayFormat = (value, rangeType) => {
  if (!value) {
    return rangeType === 'start' ? '活动开始时间' : '活动结束时间'
  }

  return dayjs(value).format('YY年MM月DD日')
}

function handleConfirm({ value }) {
  console.log(value)
}

const guideStep = ref(0)
const scanCodeMessage = ref([
  {
    title: '点击保存二维码',
    icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/tap.png',
    desc: '保存二维码',
  },
  {
    title: '右上角关闭小程序',
    icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/close.png',
    desc: '识别相册内二维码',
  },
  {
    title: '识别相册内二维码',
    icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/scan.png',
    desc: '即刻接单',
  },
])

const toast = useToast()
const showRefresh = ref(false)
const canvasReactive = reactive<{ ani: any }>({
  ani: null,
})
const modules = ref([])
const codeRef = ref()
const authData = ref<AuthStatus>()

const Size = {
  width: 300,
  height: 300,
}

const init = async () => {
  const _this = getCurrentInstance()
  // 组件下需要通过组件实例使用
  const query = uni.createSelectorQuery().in(_this.proxy)

  query
    .select('#lottie')
    .node(async (res) => {
      const canvas = res.node
      const context = canvas.getContext('2d')

      // 处理真机显示模糊
      const dpr = uni.getWindowInfo().pixelRatio
      canvas.width = Size.width * dpr
      canvas.height = Size.height * dpr
      context.scale(dpr, dpr)

      lottie.setup(canvas)
      canvasReactive.ani = lottie.loadAnimation({
        loop: true,
        autoplay: true,
        path: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/wait3.json',
        // path: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/crowdsource-wechat/wait.json',
        rendererSettings: {
          context,
        },
      })
    })
    .exec()
}

const handleFresh = () => {
  showRefresh.value = false
  modules.value = []
  getCode()
}

const onSave = () => {
  uni.canvasToTempFilePath(
    {
      canvasId: 'qrcode',
      success: function (res) {
        uni.saveImageToPhotosAlbum({
          filePath: res.tempFilePath,
          success(res) {
            uni.showToast({
              icon: 'none',
              title: '保存成功',
            })
          },
          fail(err) {
            if (err.errMsg === 'saveImageToPhotosAlbum:fail auth deny') {
              uni.showToast({
                icon: 'none',
                title: '请前往右上角设置页面授权',
              })
            }
            uni.hideLoading()
          },
        })
      },
      fail: function (res) {
        uni.showToast({ icon: 'none', title: '图片生成失败' })
      },
    },
    codeRef.value,
  )
}

const goBack = () => {
  uni.navigateBack()
}

const getAuthStatusData = () => {
  getAuthStatus().then((res) => {
    authData.value = res.data

    if (res.data?.state === ChannelAuthStatus.TIME_OUT) {
      showRefresh.value = true
      toast.show('二维码过期，点击刷新重新获取')
      return
    }
    if (res.data?.state === ChannelAuthStatus.SUCCESS) {
      Reservation().then(() => {
        updateBaseInfoData()
        uni.navigateTo({
          url: '/pages/fill-order/index',
        })
      })
      return
    }
    showRefresh.value = false

    if (res.data?.state === ChannelAuthStatus.WAIT) {
      timer2.value = setTimeout(getAuthStatusData, 1000)
    }
  })
}
const timer = ref(null)
const timer2 = ref(null)

const getCode = () => {
  getArtificialScanCode().then((res) => {
    if (res.data?.state === StatusScanCodeRes.TIME_OUT) {
      showRefresh.value = true
      toast.show('获取二维码超时，点击刷新重新获取')
      return
    }
    showRefresh.value = false

    if (res.data?.state === StatusScanCodeRes.SUCCESS) {
      if (!res.data.qrCode) {
        return toast.show('没返回url')
      }
      createQrCode(res.data.qrCode)
    } else if (res.data?.state === StatusScanCodeRes.WAIT) {
      timer.value = setTimeout(getCode, 1000)
    }
  })
}

const createQrCode = (url) => {
  const qr = new UQRCode()
  qr.data = url
  qr.make()
  modules.value = qr.modules
  getAuthStatusData()

  // 绘制canvas用于下载图片
  const qr2 = new UQRCode()
  // 设置二维码内容
  qr2.data = url
  // 设置二维码大小，必须与canvas设置的宽高一致
  qr2.size = 150
  // 调用制作二维码方法
  qr2.make()
  // 获取canvas上下文
  const canvasContext = uni.createCanvasContext('qrcode', this) // 如果是组件，this必须传入
  // 设置uQRCode实例的canvas上下文
  qr2.canvasContext = canvasContext
  // 调用绘制方法将二维码图案绘制到canvas上
  qr2.drawCanvas()
}
let waitJson

onShow(() => {
  getCode()
  init()
})

const query = withDefaults(
  defineProps<{
    isShowToast?: string
  }>(),
  {},
)
const showToastFlag = ref(false)
onMounted(() => {
  // useUserStore().isToAuth = true
  if (query.isShowToast) {
    guideStep.value = 0
    showToastFlag.value = true
  }
  if (useUserStore().isGuide) {
    showToastFlag.value = true
  }
})
const onKonw = () => {
  showToastFlag.value = false
  useUserStore().isGuide = false
}

onHide(() => {
  modules.value = []
})

onUnmounted(() => {
  modules.value = []
  clearTimeout(timer2.value)
  clearTimeout(timer.value)
  timer.value = null
  timer2.value = null
  // useUserStore().isToAuth = false
  // 页面退出需销毁
  toRaw(canvasReactive).ani?.destroy()
})
</script>

<style lang="scss" scoped>
.box-top {
  width: 750rpx;
  height: 428rpx;
  background: linear-gradient(
    180deg,
    #dcdcfa 0%,
    #cee0fa 23%,
    #dae3f4 39%,
    #b7dff6 69%,
    #f7f7f7 100%
  );
  border-radius: 0rpx 0rpx 0rpx 0rpx;
}
.box-mid {
  width: 686rpx;
  height: 626rpx;
  // background-color: #fff;
  background: linear-gradient(180deg, #d9eaf5 0%, #ffffff 30%);
  border-radius: 20rpx 20rpx 20rpx 20rpx;
}
.login-tag {
  left: calc(50% - 113rpx);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 226rpx;
  height: 80rpx;
  margin: 0 auto;
  font-size: 30rpx;
  font-weight: bold;
  color: white;
  background: url(https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/loginTag.png)
    no-repeat center / 100% 100%;
}
</style>
