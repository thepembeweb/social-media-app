import {
  View,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState, useCallback, memo } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCommentRequest } from "@/services/commentsService";
import { useAuth } from "@/providers/AuthProvider";

interface NewCommentInputProps {
  post_id: number;
  placeholder?: string;
  onCommentSuccess?: () => void;
}

function NewCommentInput({
  post_id,
  placeholder = "Add a comment...",
  onCommentSuccess,
}: NewCommentInputProps) {
  const [content, setContent] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const { session } = useAuth();
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: () => {
      if (!session?.accessToken) {
        throw new Error("Not authenticated");
      }
      return createCommentRequest({ content }, post_id, session.accessToken);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["posts", post_id] });
      queryClient.invalidateQueries({ queryKey: ["comments", post_id] });
      setContent("");
      onCommentSuccess?.();
    },
    onError: (error) => {
      console.error("Failed to create comment:", error);
      Alert.alert("Error", "Failed to create comment. Please try again.");
    },
  });

  const handleSubmit = useCallback(() => {
    const trimmedContent = content.trim();
    if (!trimmedContent || isPending) return;

    mutate();
  }, [content, isPending, mutate]);

  const isSubmitDisabled =
    !content.trim() || isPending || !session?.accessToken;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
    >
      <View
        className={`p-4 flex-row items-center gap-3 ${
          isFocused ? "bg-gray-50" : "bg-white"
        } border-t border-gray-200`}
      >
        <View className="flex-1">
          <TextInput
            placeholder={placeholder}
            value={content}
            onChangeText={setContent}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className={`bg-gray-100 px-4 py-3 rounded-[20px] flex-1 min-h-[44px] max-h-[120px] ${
              isFocused ? "bg-gray-200 border border-blue-200" : ""
            }`}
            multiline
            maxLength={500}
            textAlignVertical="top"
            returnKeyType="default"
            blurOnSubmit={false}
            editable={!isPending}
          />
        </View>

        <TouchableOpacity
          onPress={handleSubmit}
          disabled={isSubmitDisabled}
          className={`w-10 h-10 rounded-full items-center justify-center ${
            isSubmitDisabled ? "bg-gray-200" : "bg-blue-500"
          }`}
          activeOpacity={0.7}
        >
          {isPending ? (
            <ActivityIndicator size="small" color="white" />
          ) : (
            <Ionicons
              name="send"
              size={18}
              color={isSubmitDisabled ? "gray" : "white"}
            />
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

export default memo(NewCommentInput);
