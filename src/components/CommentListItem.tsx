import { View, Text, Image, TouchableOpacity } from "react-native";
import { Comment } from "@/types/models";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { memo } from "react";

dayjs.extend(relativeTime);

interface CommentListItemProps {
  comment: Comment;
  onUserPress?: (userId: string) => void;
  onCommentPress?: (commentId: string) => void;
}

function CommentListItem({
  comment,
  onUserPress,
  onCommentPress,
}: CommentListItemProps) {
  const handleUserPress = () => {
    onUserPress?.(comment.author.id);
  };

  const handleCommentPress = () => {
    onCommentPress?.(comment.id);
  };
  return (
    <TouchableOpacity
      className="flex-row gap-3 p-4 border-b border-b-gray-200"
      onPress={handleCommentPress}
      activeOpacity={0.7}
    >
      <TouchableOpacity onPress={handleUserPress} activeOpacity={0.7}>
        <Image
          source={{ uri: comment.author.avatar }}
          className="w-12 h-12 rounded-full"
        />
      </TouchableOpacity>

      <View className="gap-2 flex-1">
        <TouchableOpacity
          className="flex-row gap-1 flex-wrap"
          onPress={handleUserPress}
          activeOpacity={0.7}
        >
          <Text className="font-semibold" numberOfLines={1}>
            {comment.author.name}
          </Text>
          <Text className="text-gray-500" numberOfLines={1}>
            {comment.author.handle}
          </Text>
          <Text className="text-gray-500">·</Text>
          <Text className="text-gray-500" numberOfLines={1}>
            {dayjs(comment.created_at).fromNow()}
          </Text>
        </TouchableOpacity>

        <Text className="leading-5 text-gray-900">{comment.content}</Text>

        <View className="flex-row gap-5 mt-2"></View>
      </View>
    </TouchableOpacity>
  );
}

export default memo(CommentListItem);
