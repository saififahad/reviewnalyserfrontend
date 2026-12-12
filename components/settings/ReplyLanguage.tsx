import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

export default function ReplyLanguage() {
  return (
    <div>
      <Select defaultValue="English">
        <SelectTrigger className="w-full bg-white shadow rounded-xl">
          <SelectValue placeholder="Select language" />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          <SelectItem value="English">English</SelectItem>
          <SelectItem value="Hindi">Hindi</SelectItem>
          <SelectItem value="Spanish">Spanish</SelectItem>
          <SelectItem value="French">French</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
