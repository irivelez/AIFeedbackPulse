import { useFormContext } from "react-hook-form";
import { AssessmentFormData } from "@/types/assessment";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";

export function SuccessCriteriaStep() {
  const { control } = useFormContext<AssessmentFormData>();

  return (
    <div className="space-y-6">
      <FormField
        control={control}
        name="successCriteria.criteria"
        render={({ field }) => (
          <FormItem>
            <FormLabel>
              How would you measure success for an AI implementation in your organization?
            </FormLabel>
            <FormControl>
              <Textarea 
                placeholder="E.g., Reduced operational costs, improved customer satisfaction scores..." 
                rows={3}
                {...field} 
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      
      <FormField
        control={control}
        name="successCriteria.timeline"
        render={({ field }) => (
          <FormItem>
            <FormLabel>What's your expected timeline for beginning digital transformation initiatives?</FormLabel>
            <Select 
              onValueChange={field.onChange} 
              defaultValue={field.value}
            >
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder="Select timeline" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="immediate">Immediately</SelectItem>
                <SelectItem value="3months">Within the next 3 months</SelectItem>
                <SelectItem value="6months">Within the next 6 months</SelectItem>
                <SelectItem value="year">Within the next year</SelectItem>
                <SelectItem value="exploring">Just exploring options now</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
      
      <FormField
        control={control}
        name="successCriteria.budget"
        render={({ field }) => (
          <FormItem>
            <FormLabel>What's your approximate budget for technology investments?</FormLabel>
            <Select 
              onValueChange={field.onChange} 
              defaultValue={field.value}
            >
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder="Select budget range" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="under10k">Under $10,000 USD</SelectItem>
                <SelectItem value="10k50k">$10,000 - $50,000 USD</SelectItem>
                <SelectItem value="50k100k">$50,000 - $100,000 USD</SelectItem>
                <SelectItem value="100k500k">$100,000 - $500,000 USD</SelectItem>
                <SelectItem value="over500k">Over $500,000 USD</SelectItem>
                <SelectItem value="undecided">Not yet determined</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
      
      <div className="pt-4 border-t border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={control}
            name="successCriteria.name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="successCriteria.email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email Address</FormLabel>
                <FormControl>
                  <Input type="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="successCriteria.phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone Number</FormLabel>
                <FormControl>
                  <Input type="tel" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="successCriteria.preferredContact"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Preferred Contact Method</FormLabel>
                <Select 
                  onValueChange={field.onChange} 
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select preferred contact method" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="email">Email</SelectItem>
                    <SelectItem value="phone">Phone</SelectItem>
                    <SelectItem value="either">Either</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <div className="mt-6">
          <FormField
            control={control}
            name="successCriteria.consent"
            render={({ field }) => (
              <FormItem className="flex items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel className="text-sm text-gray-700">
                    I consent to having my information stored and processed to receive information about AI adoption services and personalized insights based on my responses.
                  </FormLabel>
                </div>
              </FormItem>
            )}
          />
        </div>
      </div>
    </div>
  );
}
