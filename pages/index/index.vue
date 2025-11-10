<template>
	<view class="content">
		 <van-button @tap="wxLogin" type="default">默认按钮</van-button>
		        <van-button @tap="callApi" type="primary">主要按钮</van-button>
		        <van-button @tap="checkLogin" type="warning">警告按钮</van-button>
		        <van-button type="danger">危险按钮</van-button>
	</view>
</template>

<script>
import { homeData } from '@/common/api/home.js'; // 引入定义的 API 函数	
import { checkUserLogin } from '@/common/api/storage.js'; // 引入定义的 API 函数	

	export default {
		data() {
			return {
				title: 'Hello'
			}
		},
		onLoad() {

		},
		methods: {
			async callApi() {
				       try {
				         const result = await homeData();
				         console.log('Data from server:', result);
				         // 处理获取到的数据
				       } catch (error) {
				         console.error('Error fetching data:', error);
				         // 处理错误情况
				       }
				
			      // uni.request({
			      //   url: 'https://api.example.com/data', // 接口地址
			      //   method: 'GET', // 请求方法，可以是 GET 或 POST 等
			      //   data: {
			      //     // 请求参数
			      //     key1: 'value1',
			      //     key2: 'value2'
			      //   },
			      //   success: (res) => {
			      //     // 请求成功回调
			      //     console.log('请求成功', res.data);
			      //     // 在这里处理服务端接口返回的数据
			      //   },
			      //   fail: (err) => {
			      //     // 请求失败回调
			      //     console.error('请求失败', err);
			      //   }
			      // });
			    },
				checkLogin() {
					
					uni.setStorage({
					  key: 'token',
					  data:  '222222222222222222' ,
					  success: function () {
					    console.log('登录信息存储成功');
					  }
					});
					     checkUserLogin().then((hasToken) => {
								  if (hasToken) {
									console.log('Token 存在');
									// 执行相应的操作
								  } else {
									console.log('Token 不存在');
									// 执行其他操作，如跳转到登录页
								  }
								}).catch((error) => {
								  console.error('检查Token出错', error);
								});
						 //  	console.log(3333)
							// console.log(ret)
					},
				   wxLogin() {
				      uni.login({
				        provider: 'weixin',
				        success: (loginRes) => {
				          console.log('微信登录成功', loginRes);
				          // 在这里处理获取到的 code，发送到服务端进行登录验证
				          this.getUserInfo(loginRes.code);
				        },
				        fail: (loginErr) => {
				          console.error('微信登录失败', loginErr);
				        }
				      });
				    },
					
					 getUserInfo(code) {
					      // 发送 code 到服务端，服务端通过微信登录凭证 code 获取用户的唯一标识 openId 和会话密钥 sessionKey
					      // 在这里使用 uni.request 发起异步请求，具体根据服务端接口文档进行调整
					      uni.request({
					        url: 'https://your-api-server.com/login', // 替换成你的服务端登录接口地址
					        method: 'POST',
					        data: {
					          code: code
					        },
					        success: (res) => {
					          console.log('服务端登录成功', res.data);
					          // 在这里处理服务端返回的登录信息
					        },
					        fail: (err) => {
					          console.error('服务端登录失败', err);
					        }
					      });
					    },
		}
	}
</script>

<style>
	.content {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.logo {
		height: 200rpx;
		width: 200rpx;
		margin-top: 200rpx;
		margin-left: auto;
		margin-right: auto;
		margin-bottom: 50rpx;
	}

	.text-area {
		display: flex;
		justify-content: center;
	}

	.title {
		font-size: 36rpx;
		color: #8f8f94;
	}
</style>
