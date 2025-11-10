import { http } from '@/common/js_sdk/luch-request/index.js'

// 普通用户 资源列表
export function resourcesList(data) {
	return new Promise(function(resolve, reject) {
		http.post('/v1/60ee7f18d2a38', data).then(res => {
			resolve(res)
		}).catch(err => {
			reject(err)
		})
	})
}

// 回收员 废品 废旧 我的订单
export function orderList(data) {
	return new Promise(function(resolve, reject) {
		http.post('/v1/60ee9f1eda1d3', data).then(res => {
			resolve(res)
		}).catch(err => {
			reject(err)
		})
	})
}

// 回收员 我的订单 详情
export function orderDetail(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/60eea31a43d04', data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err)
  	})
  })
}

// 回收员 删除当前订单
export function deleteOrder(data) {
   return new Promise(function(resolve, reject) {
   	http.post('/v1/60eeb5427ccfc', data).then(res => {
   		resolve(res)
   	}).catch(err => {
   		reject(err)
   	})
   })
}

// 废旧回收员 修改报价
export function editMyOffer(data) {
  return new Promise(function(resolve, reject) {
  	http.post('/v1/60f920559cfdd', data).then(res => {
  		resolve(res)
  	}).catch(err => {
  		reject(err) 
  	})
  })
}
