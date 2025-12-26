'use strict';

/**
 * @param {Egg.Application} app - egg application
 */
module.exports = app => {
    const { router, controller } = app;
    router.get('/', controller.home.home); //主页
    router.get('home','/home', controller.home.home); //主页
    router.get('/aboutUs', controller.home.aboutUs); //关于我们
    router.get('/member', controller.home.member); //成员与伙伴
    router.get('/talentDev', controller.home.talentDev); //关于我们
    router.get('/talentDev/trainingDetail', controller.home.trainingDetail); //关于我们
    router.get('/talentDev/projectDetail', controller.home.projectDetail); //全部活动
    router.get('/meetingDetial/:year', controller.home.meetingDetial); //年会详情
    router.get('/meetingDetial/:year/:guest_id', controller.home.guestDetial); //年会详情
    router.get('/allActive', controller.home.allActive); //全部活动
    router.get('/activeDetial', controller.home.activeDetial); //活动详情
    router.get('/dataCenter', controller.home.dataCenter); //资料中心
    router.get('/search', controller.home.search)//搜索详情
    router.get('/privacy', controller.home.privacy)//隐私政策
    router.get('/videoList', controller.home.videoList)//视频列表
    router.get('/videoDetial', controller.home.videoDetial)//视频详情
    router.get('/newsList', controller.home.newsList)//新闻列表
    router.get('/newsDetial', controller.home.newsDetial)//新闻详情
    router.get('/itemDev', controller.home.itemDev)//项目回顾
    router.get('/country', controller.home.country)//乡村医生
    router.get('/itemDevDetial', controller.home.itemDevDetial)//项目详情
    router.get('/talentDevDetial/:country', controller.home.talentDevDetial)//国际项目详情
    router.get('/talentDevDetailSimple', controller.home.talentDevDetailSimple)//国际项目详情
    router.get('/inlandDev',controller.home.inlandDev)//国内项目列表
    router.get('/inlandDevDetial',controller.home.inlandDevDetial)//国内项目列表 
    router.get('/newDataDetial',controller.home.newDataDetial)//资料详情
    router.get('/relevantPolicy',controller.home.relevantPolicy)//相关政策列表
    router.get('/policyDetial',controller.home.policyDetial)//相关政策详情
    router.get('/question',controller.home.question)//常见问题
    router.get('/login',controller.home.login)//登录
};