import { nanoid } from "nanoid";
import Url from "../models/url.Schema.js";


export const shortenUrl = async (req, res) => {
    const{originalUrl}= req.body
    try {
const shortUrl = `${import.meta.env.VITE_API_URL}/api/${nanoid(8)}`;        const newUrl= await Url.create({
            originalUrl,
            shortUrl,
            user:req.user._id
        })
        await res.status(200).json({
            message:"url created successfully",
            shortUrl:shortUrl
        })
    } catch (error) {
        res.status(500).json({
            message:"server error",
            error:error.message
        })
        
    }
}

export const redirectUrl = async (req,res)=>{
    const{code}=req.params
    try {
        const url = await Url.findOneAndUpdate(
            {shortUrl:`http://localhost:4000/api/${code}`},
            {$inc:{clicks:1},
            $push:{
                clicksHistory:{clickedAt:new Date()}
            }
        
        },
            
            {new:true}
        )
        if(!url){
            return res.status(404).json({
                message:"url not found"
            })
        }
        res.redirect(url.originalUrl);
        
    } catch (error) {
       res.status(500).json({
            message: "Server error",
            error: error.message
        }); 
        
    }
}

export const getGraphData = async (req,res)=>{
    try {
        const analytics = await Url.aggregate([
            {
                $unwind:"$clicksHistory"
            },
            {
                $group:{
                    _id:{
                        month: { $month: "$clicksHistory.clickedAt" },
                        year: { $year: "$clicksHistory.clickedAt" }
                    },
                    clicks:{$sum:1}
                },
                
            },
            {
                $sort:{
                    "_id.year":1,
                    "_id.month":1
                }
            }

        ])
        const graphData = analytics.map((item)=>({
            month:new Date(
                item._id.year,
                item._id.month-1
            ).toLocaleString("en-US",{month:"short"}),
            clicks:item.clicks
        }))
        res.status(200).json({
            message:"Clicks analytics fetched successfully",
            graphData
        })
        
    } catch (error) {
        res.status(500).json({
      message: "Server error",
      error: error.message
    });
    }
}

export const getDashBoardStats = async (req,res)=>{
    try {
        const totalUrls = await Url.countDocuments();
        const clickStats = await Url.aggregate([
            {
                $group:{
                    _id:null,
                    totalClicks:{$sum:"$clicks"}
                }
            }
        ])
        const today = new Date();
        today.setHours(0,0,0,0)
        
        const monthStart = new Date();
        monthStart.setDate(1)
        monthStart.setHours(0,0,0,0)

        const todayUrls = await Url.countDocuments({
            createdAt:{$gte:today}
        })

         const monthlyUrls = await Url.countDocuments({
            createdAt: { $gte: monthStart }
        });

        res.status(200).json({
            message:"Dashboard status fetched successfully",
            totalUrls,
            todayUrls,
            monthlyUrls,
            totalClicks:clickStats[0]?.totalClicks ||0

        })

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
        
    }
}

export const getAllUrls = async(req,res)=>{
    try {
        const urls = await Url.find({
            user:req.user._id
        }).sort({createdAt:-1})
        res.status(200).json({
            message:"urls fetched successfully",
            urls
        })
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
        
    }
}