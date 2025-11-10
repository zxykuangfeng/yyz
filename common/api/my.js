import { http } from '@/common/js_sdk/luch-request/index.js'

// 获取消息数量
export function messageNum() {
	return new Promise(function(resolve, reject) {
		http.post('/v1/5ff58503a5ab7').then(res => {
			resolve(res)
		}).catch(err => {
			reject(err)
		})
	})
}

// 获取用户信息
export function getUserInfo(data) {
	return new Promise(function(resolve, reject) {
		http.post('/v1/5c78c4772da97',data).then(res => {
			resolve(res)
		}).catch(err => {
			reject(err)
		})
	})
}

// 跟新用户信息
export function updateUserInfo(data) {
	return new Promise(function(resolve, reject) {
		http.post('/v1/5cb54af125f1c',data).then(res => {
			resolve(res)
		}).catch(err => {
			reject(err)
		})
	})
}

// 获取消息列表
export function messageList(data) {
	return new Promise(function(resolve, reject) {
		http.post('/v1/5cc56966e9287',data).then(res => {
			resolve(res)
		}).catch(err => {
			reject(err)
		})
	})
}

// 获取我的发布列表
export function myReleaseList(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/60ee9f1eda1d3',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}
//获取我的投诉列表


export function allMyComplaintsDetail(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/64439768824b8',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}
//获取我的评价列表

export function allMyPubilshDetail(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/644398c96355c',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}
// 获取客服电话
export function serviceInfo() {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/60f143cf742b3').then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 取消订单
export function cancelOrder(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/60eeb2d19274b',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 删除订单
export function deleteOrder(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/60eeab71e8db5',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 确认完成订单
export function completeOrder(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/60eeaef9543bf',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}
// 确认完成订单2222222
export function confirmList(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/64473c725d623',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}
// 确认询价
export function confirmInquiry(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/60eeadaf2addf',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}
//获取我发布的一键询价的资源详情
export function  ResourcesDetailData(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/643b8abf65b47',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}
//查询和作者的资源获取用户id  

export function  SelectDetailData(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/6445e48fd948c',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}
//订单完成后的评价按钮
export function  publishDetailData(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/6443985730322',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}
//订单完成后投诉按钮

export function  PublishErrorData(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/6443964de9c15',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}
//用户端确定合作
export function allResourcesDetail(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/643cb5b9b7779',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}
// 获取我发布的资源详情
export function myResourcesDetail(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/60eea31a43d04',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 获取原因列表
export function cancelReasonList() {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/60fa46e9cde95').then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}


// 我的发布钢铁直通车详情
export function steepDetails(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/60eeb4f8117bc',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 修改密码
export function updatePwd(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/5caeeba9866aa',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 设置支付密码
export function setPayPassword(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/5f69e0271835d', data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 检测支付密码  (不传参数 表示检查是否已经设置支付密码)
export function checkPayPassword(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/5f64a4d364b44',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 检测是否绑定微信或支付宝
export function checkBindAccout(data) {
  return new Promise(function(resolve, reject) {
  	http.get(`/v1/5d7b9bd1c7d7c?account_type=${data}`).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 修改支付密码
export function updatePayPasswrod(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/5f69dfd20a8c5',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 忘记支付密码
export function forgetPayPwd(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/5f69e1b6a9b68',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 注销账号
export function logOffAccount(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/60eeb157ea4e7',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 获取加盟信息
// category_id【分类id。类型：int(11) unsigned】4：垃圾分类宣传  15：用户协议   16：隐私协议   17：提现规则     20：签到规则    23：加盟我们   24：关于我们   25：平台保证金协议
export function joinInfo(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/5d63befcb25d9',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

/**
 * 回收员
 */

// 获取注册信息
export function getRegInfo(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/60ef8d412bb53',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 修改回收员信息
export function updateRecoveryInfo(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/60ee54ff834e8',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 保证金缴纳状态
export function bondStatus() {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/60eeabf970c50').then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 获取城市列表
export function cityList() {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/60ef92327adb7').then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 修改我的服务区域
export function editServiceArea(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/60eead72872b0',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 我的钱包 余额明细
export function balanceDetail(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/5cc45422e5c87',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 绑定账号
export function bindAccout(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/5d7b7d4007529',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 提现
export function withdrawal(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/5ce25d5e1ffb8', data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 获取提现记录
export function withdrawList(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/5ff5675a0bb6e',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 获取充值列表
export function rechargeList(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/5cd2b4631e656',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 统一下单接口
export function placeOrder(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/5d784b976769e',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 发起支付宝支付
export function alipayOrder(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/5d7a088403825',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 发起微信支付
export function wxpayOrder(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/5d7868c138418',data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 在线更新
export function updateApp(data) {
  return new Promise(function(resolve, reject) {
    http.post('/v1/5f3de8d284639',data).then(res => {
    	resolve(res)
    }).catch(err => {
    	reject(err)
    })
  })
}

// 获取意见反馈类型
export function suggestionsType() {
  return new Promise(function(resolve, reject) {
    http.post('/v1/5d63ba953ee01').then(res => {
    	resolve(res)
    }).catch(err => {
    	reject(err)
    })
  })
}

// 提交意见反馈
export function addSuggestions(data) {
  return new Promise(function(resolve, reject) {
    http.post('/v1/5cc3f28296cf0',data).then(res => {
    	resolve(res)
    }).catch(err => {
    	reject(err)
    })
  })
}
