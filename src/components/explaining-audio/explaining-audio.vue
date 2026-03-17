<template>
  <view class="audio_container">
    <view class="flex items-center">
      <image
        @tap="handleFastRewind"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/get-back.svg"
        class="w-[40rpx] h-[40rpx]"
      ></image>
      <view class="flex-[1] flex-shrink-0 pos-relative">
        <slider
          backgroundColor="#7C7C7C"
          activeColor="#FFFFFF"
          @change="handleSliderChange"
          :value="sliderIndex"
          :max="maxSliderIndex"
          block-color="#FFFFFF"
          :block-size="16"
        />
        <view
          class="color-[rgba(255,255,255,0.9)] text-[20rpx] flex justify-between items-center px-[32rpx] pos-absolute bottom-[-7rpx] left-0 right-0"
        >
          <text>
            {{ currentTimeText }}
          </text>
          <text>
            {{ totalTimeText }}
          </text>
        </view>
      </view>
      <image
        @tap="handleFastForward"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/fast-forward.svg"
        class="w-[40rpx] h-[40rpx]"
      ></image>
    </view>

    <view class="flex items-center justify-between mt-[40rpx] px-[24rpx]">
      <image
        @tap="handleChageSpeed"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/triple-speed.svg"
        class="pos-relative"
        style="width: 56rpx; height: 48rpx"
      >
        <text class="speed-text">{{ playSpeed }}</text>
      </image>
      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/previous.svg"
        style="width: 48rpx; height: 48rpx"
        @click="handleChangePreviousOrNext('previous')"
      ></image>
      <image
        @tap="handleChangeAudioState"
        v-show="!isPlaying"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/play-audio.svg"
        style="width: 100rpx; height: 100rpx"
      ></image>
      <image
        @tap="handleChangeAudioState"
        v-show="isPlaying"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/audio-pause.svg"
        style="width: 100rpx; height: 100rpx"
      ></image>
      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/next.svg"
        style="width: 48rpx; height: 48rpx"
        @click="handleChangePreviousOrNext('next')"
      ></image>

      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/play-list.svg"
        style="width: 48rpx; height: 48rpx"
        @click="handleOpenAudioPopup"
      ></image>
    </view>
  </view>

  <audio-list-popup
    ref="audioPopup"
    :voiceSubList="voiceSubList"
    :nowPlayId="nowPlayId"
    @changeVoiceSrc="changeVoiceSrc"
    @changeNowPlayId="changeNowPlayId"
  ></audio-list-popup>
</template>

<script setup lang="ts">
import dayjs from 'dayjs'
import duration from 'dayjs/plugin/duration'
import type { VoiceScenicInfoRes, SubScenicItem } from '@/service/voice-scenic'
dayjs.extend(duration)

const emit = defineEmits(['changeVoiceScenicInfo'])
const audioPopup = ref()
const isIOS = uni.getDeviceInfo().platform === 'ios' // 判断是否是IOS
const isStopTicker = ref(false) // 是否停止计时器
const totalTimeText = ref('00:00') // 视频总长度文字
const currentTimeText = ref('00:00') // 视频已播放长度文字
// const bgAudioManager = ref(null) // 后台音频控制器
const innerAudioContext = ref(null) // 内部音频控制器
const isPlaying = ref(false) // 播放状态
const sliderIndex = ref(0) // 滑块当前值
const maxSliderIndex = ref(100) // 滑块最大值
const IsReadyPlay = ref(false) // 是否已经准备好可以播放了
const speedValue = ref([0.5, 0.8, 1.0, 1.25, 1.5, 2.0])
const speedValueIndex = ref(2) // 倍速播放速度
const playSpeed = ref('1.0') // 播放倍速 可取值：0.5/0.8/1.0/1.25/1.5/2.0
const voiceFileSrc = ref<string>() // 音频地址
const voiceSubList = ref<SubScenicItem[]>([]) // 音频列表
const nowPlayId = ref() // 当前播放音频id
const changeSpeedTigger = ref(false) // 倍速变更触发器

// 点击变更播放状态
const handleChangeAudioState = () => {
  if (isPlaying.value && !innerAudioContext.value.paused) {
    audioPause()
  } else {
    audioPlay()
  }
}

// 开始播放
const audioPlay = () => {
  innerAudioContext.value.play()
  isPlaying.value = true
  if (isStopTicker.value) {
    innerAudioContext.value.src = voiceFileSrc.value
    isStopTicker.value = false
  }
}
// 暂停播放
const audioPause = () => {
  innerAudioContext.value.pause()
  isPlaying.value = false
}

// 变更滑块位置
const handleSliderChange = (e) => {
  changePlayProgress(e.detail ? e.detail.value : e)
}
// 更改播放倍速
const handleChageSpeed = () => {
  changeSpeedTigger.value = true // 倍速变更触发器
  // 获取播放倍速列表长度
  const speedCount = speedValue.value.length
  // 如果当前是最大倍速，从-1开始
  if (speedValueIndex.value === speedCount - 1) {
    speedValueIndex.value = -1
  }
  // 最新倍速序号
  speedValueIndex.value += 1
  // 获取最新倍速文字
  playSpeed.value = speedValue.value[speedValueIndex.value].toFixed(1)

  if (isIOS) {
    // 暂停播放
    innerAudioContext.value.pause()
    // 变更播放倍速
    innerAudioContext.value.playbackRate = Number(playSpeed.value) // 变更播放倍速
    // 开始播放
    innerAudioContext.value.play()
  } else {
    // 变更播放倍速
    innerAudioContext.value.playbackRate = Number(playSpeed.value) // 变更播放倍速
  }
}

// 音频播放事件处理函数 (持续触发) - 获取当前播放时长
const onTimeUpdate = (currentTime) => {
  // 修改进度时间和滑块
  currentTimeText.value = getFormateTime(currentTime)
  sliderIndex.value = Number(parseFloat(currentTime).toFixed(2))
  if (!isIOS) {
    innerAudioContext.value.playbackRate = Number(playSpeed.value) // 变更播放倍速
  }
}

// 快退15秒
const handleFastRewind = () => {
  if (IsReadyPlay.value) {
    const value = parseInt(String(sliderIndex.value)) - 15
    changePlayProgress(value >= 0 ? value : 0)
  }
}
// 快进15秒
const handleFastForward = () => {
  if (IsReadyPlay.value) {
    const value = parseInt(String(sliderIndex.value)) + 15
    changePlayProgress(value <= maxSliderIndex.value ? value : maxSliderIndex.value)
  }
}

// 更改播放进度
const changePlayProgress = (value) => {
  innerAudioContext.value.seek(value)
  sliderIndex.value = value
  currentTimeText.value = getFormateTime(value)
}
// 秒转换为00:00:00
const getFormateTime = (time) => {
  const ms = time * 1000 // 1485000毫秒
  // 使用 dayjs 创建一个时间对象
  const duration = dayjs.duration(ms, 'milliseconds')
  const formatTime = duration.format('mm:ss')
  return formatTime
}

const createAudioManager = (voiceScenicInfo: VoiceScenicInfoRes) => {
  const { name, id, voiceFileUrl, thumbnail, subList, voiceSeconds, introVoiceText } =
    voiceScenicInfo
  voiceSubList.value = [
    { name: '简介', isParent: true, id, voiceSeconds, thumbnail, introVoiceText, voiceFileUrl },
    ...subList,
  ]
  voiceFileSrc.value = voiceFileUrl
  nowPlayId.value = id

  // // 播放时长和最大进度条
  totalTimeText.value = getFormateTime(voiceSeconds)
  maxSliderIndex.value = Number(parseFloat(String(voiceSeconds)).toFixed(2))

  innerAudioContext.value = markRaw(uni.createInnerAudioContext())
  innerAudioContext.value.src = voiceFileUrl
  innerAudioContext.value.autoplay = true
  innerAudioContext.value.loop = true
  innerAudioContext.value.obeyMuteSwitch = false //  中止其他声音，可以后台播放，静音后有声音 （仅在 iOS 上生效）

  innerAudioContext.value.onTimeUpdate(() => {
    onTimeUpdate(innerAudioContext.value.currentTime)
  })
  innerAudioContext.value.onCanplay(() => {
    setTimeout(() => {
      IsReadyPlay.value = true
    }, 500)
  })
  innerAudioContext.value.onPlay(() => {
    innerAudioContext.value.playbackRate = 1.0 // 设置初始倍速
    isPlaying.value = true
  })
  innerAudioContext.value.onPause(() => {
    isPlaying.value = false
  })
  innerAudioContext.value.onStop(() => {
    isStopTicker.value = true
    sliderIndex.value = 0
    currentTimeText.value = '00:00'
    isPlaying.value = false
  })
  innerAudioContext.value.onError((res) => {
    console.log('播放错误 >>>', res)
    console.log(res.errMsg)
    console.log(res.errCode)
  })
}
// 打开音频弹窗
const handleOpenAudioPopup = () => {
  audioPopup.value.openPopop()
}
// 切换当前播放音频ID
const changeNowPlayId = (id: string) => {
  nowPlayId.value = id
}
// 子列表切换音频
const changeVoiceSrc = (voiceItem: SubScenicItem) => {
  emit('changeVoiceScenicInfo', voiceItem)
  const { voiceFileUrl, voiceSeconds, id } = voiceItem
  innerAudioContext.value.stop()
  innerAudioContext.value.src = voiceFileUrl
  nowPlayId.value = id
  // 播放时长和最大进度条
  totalTimeText.value = getFormateTime(voiceSeconds)
  maxSliderIndex.value = Number(parseFloat(String(voiceSeconds)).toFixed(2))
}

// 上一首或者下一首
const handleChangePreviousOrNext = (type) => {
  console.log('nowPlayId.value >>>', nowPlayId.value)
  const previous = type === 'previous'
  const next = type === 'next'
  // 过滤锁定的列表
  const index = voiceSubList.value.findIndex((item) => item.id === nowPlayId.value)

  if (index === 0 && previous) {
    uni.showToast({
      icon: 'none',
      title: '已经是第一个',
    })
    return
  }
  if (index === voiceSubList.value.length - 1 && next) {
    uni.showToast({
      icon: 'none',
      title: '已经是最后一个',
    })
    return
  }
  const switchIndex = next ? index + 1 : index - 1
  console.log('switchIndex >>>', switchIndex)
  if (voiceSubList.value[switchIndex]?.locked) {
    uni.showToast({
      icon: 'none',
      title: '需要购买才能使用',
    })
  } else {
    if (voiceSubList.value[switchIndex].isParent) {
      // 父景点无需调接口获取数据
      changeVoiceSrc(voiceSubList.value[switchIndex])
    } else {
      audioPopup.value.handlePlay(voiceSubList.value[switchIndex])
    }
  }
}

onUnmounted(() => {
  if (innerAudioContext.value) {
    innerAudioContext.value.destroy()
  }
})

defineExpose({
  createAudioManager,
})
</script>

<style lang="scss" scoped>
.audio_container {
  padding: 32rpx 32rpx 0;
  padding-bottom: 90rpx;
}
.speed-text {
  position: absolute;
  top: -4rpx;
  right: 0;
  left: 33rpx;
  font-size: 16rpx;
  font-weight: 600;
  color: #ffffff;
}
</style>
