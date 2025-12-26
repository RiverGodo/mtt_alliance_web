'use strict';

const Controller = require('egg').Controller;

//token:this.ctx.app.config.tokenName
class HomeController extends Controller {
  async error404() {
    const {
      app,
      ctx
    } = this;
    let env = this.app.config.env
    await ctx.render('error/404-error', {
      env
    })
  }
  async home() {
    let env = this.app.config.env
    // let activeList = await this.ctx.service.api.curlPost("v1/activity/getListByHome", {
    //   language_id:1
    // })
    let videoList = await this.ctx.service.api.curlPost("v1/video/getList", {
      language_id:1,
      page_index:1,
      page_size:6
    })
    let activeList = await this.ctx.service.api.curlPost("v1/activity/getList",{
      language_id:1,
      page_index:1,
      page_size:3
    })
    let newsListtype2 = await this.ctx.service.api.curlPost("v1/news/getList",{
      language_id:1,
      type:1,
      page_index:1,
      page_size:10
    })
    let newsListtype1 = await this.ctx.service.api.curlPost("v1/news/getList",{
      language_id:1,
      type:2,
      page_index:1,
      page_size:10
    })
    let hotnewsList = await this.ctx.service.api.curlPost("v1/news/getHotspot",{
      language_id:1
    })
    console.log(activeList);
    
    await this.ctx.render('newindex', {
      env,
      activeList:(activeList && activeList.data && activeList.data.activity_list) || [],
      // newsList:newsList.data.news_list,
      newsListtype1:(newsListtype1 && newsListtype1.data && newsListtype1.data.news_list) || [],
      newsListtype2:(newsListtype2 && newsListtype2.data && newsListtype2.data.news_list) || [],
      hotnewsList:(hotnewsList && hotnewsList.data && hotnewsList.data.news_list) || [],
      videoList:(videoList && videoList.data && videoList.data.video_list) || []
      // videoList:videoList.data.vedio_list,
      // newsList:newsList.data.news_list
    }) //首页
    // this.ctx.body={
    //   userInfo
    // }
  }
  async aboutUs() {
    let env = this.app.config.env
    await this.ctx.render('aboutUs', {
      env,
      type:parseInt(this.ctx.query.type) ? parseInt(this.ctx.query.type) : 1
    }) //关于我们
  }
  async member() {
    var env = this.app.config.env
    let memberList = await this.ctx.service.api.curlPost("v1/alliance/getMemberList", {
      page_index:1,
      page_size:999
    })
    let baseCode = await this.ctx.service.api.curlGet('v1/base/getSvgCode')
    // console.log(baseCode);
    await this.ctx.render('member', {
      env,
      memberList:memberList.data.member_list,
      type:this.ctx.query.type ? this.ctx.query.type : 1,
      baseCode:baseCode.data
    }) //成员与伙伴
  }
  async meetingDetial() {
    let env = this.app.config.env
    let meetList = await this.ctx.service.api.curlPost("v1/annualMeeting/getGuestList", {
      page_index:1,
      page_size:999,
      annual_meeting_id:1
    })
    console.log(meetList.data.guest_list);
    await this.ctx.render('active/meetingDetial', {
      env,
      meetList:meetList.data.guest_list,
      type:parseInt(this.ctx.query.type) ? parseInt(this.ctx.query.type) : 0
    }) //年会详情
  }

  // 年会嘉宾详情

  async guestDetial() {
    let env = this.app.config.env
    let params = this.ctx.params
    let guest_id = params.guest_id
    let guestInfo = await this.ctx.service.api.curlPost("v1/guest/getDetail", {
      "guest_id": +guest_id
    })
    console.log(guestInfo);
    await this.ctx.render('active/guestDetail', {
      env,
      guestInfo:guestInfo.data
    }) //年会详情
  }

  async allActive() {
    let env = this.app.config.env
    let activeList = await this.ctx.service.api.curlPost("v1/activity/getList", {
      page_index:1,
      page_size:999,
      language_id:1
    })
    // console.log(activeList.data);
    
    await this.ctx.render('active/allActive', {
      env,
      activeList:activeList.data.activity_list
    }) //年会详情
  }//全部活动
  
  async activeDetial() {
    let env = this.app.config.env
    let activeDetial = await this.ctx.service.api.curlPost("v1/activity/getDetail", {
      activity_id: parseInt(this.ctx.query.id)
    })
    console.log(JSON.parse(activeDetial.data.body_json));
    await this.ctx.render('active/activeDetial', {
      env,
      activeDetial:activeDetial.data,
      activeJsonDetial:JSON.parse(activeDetial.data.body_json)
    }) //年会详情
  }

  async dataCenter() {
    let env = this.app.config.env
    let getDCType = await this.ctx.service.api.curlPost("v1/dc/getDCType", {
      data_type: parseInt(this.ctx.query.type) ? parseInt(this.ctx.query.type) : 1
    })
    let rightList = []
    let allList = ""
    if (this.ctx.query.type == 3) {
      for (let p = 0; p < getDCType.data.length; p++) {
        let adds = await this.ctx.service.api.curlPost("v1/dc/getVideoList", {
           type: getDCType.data[p].id,
           page_index:1,
           page_size:999
         })
         rightList.push(adds)
       }
      allList = await this.ctx.service.api.curlPost("v1/dc/getVideoList", {
        page_index:1,
        page_size:999
      })
    }else if(this.ctx.query.type == 2){
      for (let p = 0; p < getDCType.data.length; p++) {
        let adds = await this.ctx.service.api.curlPost("v1/dc/getPptList", {
           type: getDCType.data[p].id,
           page_index:1,
           page_size:999
         })
         rightList.push(adds)
       }
       allList = await this.ctx.service.api.curlPost("v1/dc/getPptList", {
        page_index:1,
        page_size:999
      })
    }else{
      for (let p = 0; p < getDCType.data.length; p++) {
        let adds = await this.ctx.service.api.curlPost("v1/dc/getWordList", {
           type: getDCType.data[p].id,
           page_index:1,
           page_size:999
         })
         rightList.push(adds)
       }
       allList = await this.ctx.service.api.curlPost("v1/dc/getWordList", {
        page_index:1,
        page_size:999
      })
    }
    await this.ctx.render('newDataCenter', {
      env,
      getDCType:getDCType.data,
      rightList,
      type:this.ctx.query.type ? this.ctx.query.type : 1,
      id:this.ctx.query.id ? this.ctx.query.id : '999',
      allList:allList.data
    }) //资料中心
  }
  async talentDev() {
    let env = this.app.config.env
    await this.ctx.render('newtalent', {
      env
    }) //人才培养
  }
  async trainingDetail() {
    let env = this.app.config.env
    await this.ctx.render('trainingDetail', {
      env
    }) //培训详情
  }
  async projectDetail() {
    let env = this.app.config.env
    await this.ctx.render('projectDetail', {
      env
    }) //项目详情
  }
  async search() {
    let env = this.app.config.env
    let searchList = await this.ctx.service.api.curlPost("v1/base/search", {
      str:this.ctx.query.text,
      type:parseInt(this.ctx.query.type) ? parseInt(this.ctx.query.type) : 0,
      language_id:1,
      page_index:1,
      page_size:999
    })
    console.log(searchList.data.list);
    await this.ctx.render('search', {
      env,
      text:this.ctx.query.text,
      type:this.ctx.query.type ? this.ctx.query.type : 0,
      searchList:searchList.data.list
    }) //搜索详情
  }
  async privacy() {
    let env = this.app.config.env
    await this.ctx.render('privacy/privacy', {
      env
    }) //隐私政策
  }
  async question() {
    let env = this.app.config.env
    await this.ctx.render('privacy/question', {
      env
    }) //隐私政策
  }
  async videoList() {
    let env = this.app.config.env
    let videoList = await this.ctx.service.api.curlPost("v1/video/getList", {
      language_id:1,
      page_index:parseInt(this.ctx.query.page) ? parseInt(this.ctx.query.page) : 1,
      page_size:9
    })
    let listLength = Math.ceil(videoList.data.count / 9) 
    await this.ctx.render('video/videoList', {
      env,
      videoList:videoList.data.video_list,
      count:videoList.data.count,
      listLength:listLength
    }) //视频列表
  }
  async videoDetial() {
    let env = this.app.config.env
    let videoDetials = await this.ctx.service.api.curlPost("v1/video/getDetail", {
      video_id:parseInt(this.ctx.query.id)
    })
    console.log(videoDetials);
    await this.ctx.render('video/newVideoDetial', {
      env,
      videoDetials:videoDetials.data,
      videoJsonDetials:JSON.parse(videoDetials.data.body)
    }) //视频详情
  }
  async newsList() {
    let env = this.app.config.env
    let newsList = await this.ctx.service.api.curlPost("v1/news/getList", {
      language_id:1,
      type:parseInt(this.ctx.query.type) ? parseInt(this.ctx.query.type) : 0,
      page_index:1,
      page_size:1000
    })
    await this.ctx.render('news/newsList2', {
      env,
      newsList:newsList.data.news_list,
      type:parseInt(this.ctx.query.type) ? parseInt(this.ctx.query.type) : 0
    }) //新闻列表
  }
  async newsDetial() {
    let env = this.app.config.env
    let newsDetial = await this.ctx.service.api.curlPost("v1/news/getDetail", {
      news_id: parseInt(this.ctx.query.id)
    })
    // console.log(newsDetial);
    await this.ctx.render('news/newsDetial', {
      env,
      newsDetial:newsDetial.data,
      type:parseInt(this.ctx.query.type)?parseInt(this.ctx.query.type):0
    }) //新闻详情
  }
  async itemDev() {
    let env = this.app.config.env
    await this.ctx.render('itemDev', {
      env
    }) //项目回顾
  }
  async country() {
    let env = this.app.config.env
    await this.ctx.render('country', {
      env
    }) //乡村医生
  }
  async itemDevDetial() {
    let env = this.app.config.env
    await this.ctx.render('itemDevDetial', {
      env,
      type:this.ctx.query.type ? this.ctx.query.type : 1
    }) //项目详情
  }
  async talentDevDetial() {
    // 拿到 mock 数据
    let router_params = this.ctx.params
    let mock_data = this.app.mock.talentData
    let env = this.app.config.env
    if(router_params.country && mock_data[router_params.country]){
      let data = mock_data[router_params.country]
      await this.ctx.render('talentDevDetial', {
        env,
        data
      }) //国际项目详情(配图)
    }
    else{
      await this.ctx.render('error/404-error', {
        env
      })
    }
  }

  async talentDevDetailSimple() {
    let env = this.app.config.env
    await this.ctx.render('talentDevDetailSimple', {
      env
    }) //国际项目详情(无配图)
  }

  async inlandDev() {
    let env = this.app.config.env
    await this.ctx.render('inlandDev', {
      env
    }) //国内项目列表
  }
  async inlandDevDetial() {
    let env = this.app.config.env
    await this.ctx.render('inlandDevDetial', {
      env,
      type:this.ctx.query.type ? this.ctx.query.type : 1
    }) //国内项目详情
  }
  async newDataDetial() {
    let env = this.app.config.env
    let getDCType = await this.ctx.service.api.curlPost("v1/dc/getDCType", {
      data_type: parseInt(this.ctx.query.type) ? parseInt(this.ctx.query.type) : 1
    })
    console.log(getDCType);
    if (this.ctx.query.type == 1) {
      let wordDetail = await this.ctx.service.api.curlPost("v1/dc/getWordDetail", {
        word_id:parseInt(this.ctx.query.id) ? parseInt(this.ctx.query.id) : 1
      })
      console.log(wordDetail);
      await this.ctx.render('newDataDetial', {
        env,
        type:this.ctx.query.type ? this.ctx.query.type : 1,
        id:parseInt(this.ctx.query.id) ? parseInt(this.ctx.query.id) : 1,
        wordDetail:wordDetail.data,
        leftype:wordDetail.data.type,
        DCTypeList:getDCType.data
      })
    }else if(this.ctx.query.type == 2){
      let pptDetail = await this.ctx.service.api.curlPost("v1/dc/getPptDetail", {
        ppt_id:parseInt(this.ctx.query.id) ? parseInt(this.ctx.query.id) : 1
      })
      console.log(pptDetail);
      await this.ctx.render('newDataDetial', {
        env,
        type:this.ctx.query.type ? this.ctx.query.type : 1,
        id:parseInt(this.ctx.query.id) ? parseInt(this.ctx.query.id) : 1,
        pptDetail:pptDetail.data,
        leftype:pptDetail.data.type,
        DCTypeList:getDCType.data
      })
    }else{
      let videoDetail = await this.ctx.service.api.curlPost("v1/dc/getVideoDetail", {
        video_id:parseInt(this.ctx.query.id) ? parseInt(this.ctx.query.id) : 1
      })
      console.log(videoDetail);
      await this.ctx.render('newDataDetial', {
        env,
        type:this.ctx.query.type ? this.ctx.query.type : 1,
        id:parseInt(this.ctx.query.id) ? parseInt(this.ctx.query.id) : 1,
        videoDetail:videoDetail.data,
        leftype:videoDetail.data.type,
        DCTypeList:getDCType.data
      })
    }
  }
  async relevantPolicy() {
    let env = this.app.config.env
    let policyList = await this.ctx.service.api.curlPost("v1/dc/getPolicyList", {
      language_id:1,
      page_index:1,
      page_size:1000
    })
    await this.ctx.render('relevantPolicy', {
      env,
      policyList:policyList.data.policy_list
    }) //相关政策列表
  }
  async policyDetial() {
    let env = this.app.config.env
    let policyDetail = await this.ctx.service.api.curlPost("v1/dc/getPolicyDetail", {
      policy_id:parseInt(this.ctx.query.id) ? parseInt(this.ctx.query.id) : 1
    })
    await this.ctx.render('policyDetial', {
      env,
      policyDetail:policyDetail.data
    }) //相关政策详情
  }
  async login() {
    let env = this.app.config.env
    await this.ctx.render('login/login', {}) //相关政策详情
  }
}



module.exports = HomeController;