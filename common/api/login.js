import { http } from '@/common/js_sdk/luch-request/index.js'

// 更新用户设备id
export function updateClientId(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/5d8b062aefc08', data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 手机号验证码登录
export function login(data) {
	return new Promise(function(resolve, reject) {
		http.post('/v1/5c78dca45ebc1', data).then(res => {
			resolve(res)
		}).catch(err => {
			reject(err)
		})
	})
}

// 密码登录
export function loginPassword(data) {
	return new Promise(function(resolve, reject) {
		http.post('/v1/5c78dbfd977cf', data).then(res => {
			resolve(res)
		}).catch(err => {
			reject(err)
		})
	})
}

// 第三方登录user_social_login
export function userSocialLogin(data) {
	return new Promise(function(resolve, reject) {
		http.post('/v1/5d7660a421e69', data).then(res => {
			resolve(res)
		}).catch(err => {
			reject(err)
		})
	})
}

// 绑定手机号
export function bindMobile(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/5d7757d28d076', data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 获取验证码
export function getVerification(data) {
	return new Promise(function(resolve, reject) {
		http.post('/v1/5b5bdc44796e8', data).then(res => {
			resolve(res)
		}).catch(err => {
			reject(err)
		})
	})
}

// 注册账号
export function registerAccount(data) {
	return new Promise(function(resolve, reject) {
		http.post('/v1/5cad9f63e4f94', data).then(res => {
			resolve(res)
		}).catch(err => {
			reject(err)
		})
	})
}

// 忘记密码
export function forgetPwd(data) {
	return new Promise(function(resolve, reject) {
		http.post('/v1/5caeeba9866aa', data).then(res => {
			resolve(res)
		}).catch(err => {
			reject(err)
		})
	})
}

// 提交注册信息
export function postRegInfo(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/60ee54ff834e8', data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 获取提交注册信息
export function getRegInfo(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/60ef8d412bb53',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 是否上架状态
export function getUpStoreInfo(data) {
  return new Promise(function(resolve, reject) {
    http.post('/v1/5f802beb5cb06',data).then(res => {
    	resolve(res)
    }).catch(err => {
    	reject(err)
    })
  })
}

/**
 * 微信小程序登录
 */

// 微信小程序授权登录
export function wxAuthLogin(data) {
  return new Promise(function(resolve, reject) {
    http.post('/v1/5e48bf671910d',data).then(res => {
    	resolve(res)
    }).catch(err => {
    	reject(err)
    })
  })
}

// 小程序绑定手机号
export function wxBindMobile(data) {
  return new Promise(function(resolve, reject) {
    http.post('/v1/5e497dd94fcaf',data).then(res => {
    	resolve(res)
    }).catch(err => {
    	reject(err)
    })
  })
}

// 小程序验证是否为新用户
export function checkUser(data) {
  return new Promise(function(resolve, reject) {
    http.post('/v1/617f57a4db31a',data).then(res => {
    	resolve(res)
    }).catch(err => {
    	reject(err)
    })
  })
}