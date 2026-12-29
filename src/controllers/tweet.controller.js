import mongoose, { isValidObjectId } from "mongoose";
import { Tweet } from "../models/tweet.model.js";
import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const createTweet = asyncHandler( async (req, res) => {
  //TODO: create tweet
  const { content } = req.body;
  if (!content || !content.trim() === "") {
    throw new ApiError(400, "Write something in Tweet");
  }

  const userTweet = await Tweet.create({
    content: content.trim(),
    owner: req.user?.id
  });

  if(!userTweet){
    throw new ApiError(500, "Something went wrong while creating the tweet")
  }

  return res.status(201).json(new ApiResponse(200, userTweet, "Tweet Added"));
});

const getUserTweets = asyncHandler(async (req, res) => {
  // TODO: get user tweets

  const {userId} = req.params

  if(!isValidObjectId(userId)){
    throw new ApiError(400, "Invalid User Id")
  }

  const tweets = await Tweet.find({owner: userId})

  return res
  .status(200)
  .json(
    new ApiResponse(200, tweets, "Tweet fetched successfully")
  )
});

const updateTweet = asyncHandler(async (req, res) => {
  //TODO: update tweet
  const {tweetId} = req.params
  const {content} = req.body

  if(!isValidObjectId(tweetId)){
    throw new ApiResponse(400, "Invalid tweet Id")
  }

  if(!content?.trim()){
    throw new ApiError(404, "Tweet are required")
  }
  const tweet = await Tweet.findById(tweetId)

  if(!tweet){
    throw new ApiError(400, "Tweet not Found")
  }

  if(tweet.owner?.toString() !== req.user?._id?.toString()){
    throw new ApiError(403, "Your are not allowed to change this tweet cause you are not owner")
  }

  const updatedTweet = await Tweet.findByIdAndUpdate(
    tweetId,
    {
        $set: {
            content: content.trim(),
        }
    },{
        returnDocument: "after" 
    }
  )

  return res
  .status(200)
  .json(
    new ApiResponse(
        200, updatedTweet, "Tweet Updated"
    )
  )
});

const deleteTweet = asyncHandler(async (req, res) => {
  //TODO: delete tweet
  const {tweetId} = req.params

  if(!isValidObjectId(tweetId)){
    throw new ApiError(400, "invalid tweet id")
  }

  const tweet = await Tweet.findById(tweetId)

  if(!tweet) {
    throw new ApiError(404, "Tweet Not Found")
  }

  if(tweet.owner?.toString() !== req.user?._id.toString()){
    throw new ApiError(403 , "You cannnot delete beacuse your are not owner")
  }

  const deletedTweet = await Tweet.findByIdAndDelete(tweetId)

  return res
  .status(200)
  .json(
    new ApiResponse(
        200,
        deletedTweet,
        "Tweet is deleted successfully"
    )
  )

});

export { createTweet, getUserTweets, updateTweet, deleteTweet };
