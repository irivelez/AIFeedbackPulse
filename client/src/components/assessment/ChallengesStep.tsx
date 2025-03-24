import { useFormContext } from "react-hook-form";
import { AssessmentFormData } from "@/types/assessment";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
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

export function ChallengesStep() {
  const { control } = useFormContext<AssessmentFormData>();

  return (
    <div className="space-y-6">
      <div>
        <FormLabel className="block text-sm font-medium text-gray-700 mb-3">
          What are your biggest technology challenges? (Select up to 3)
        </FormLabel>
        <div className="space-y-3">
          <FormField
            control={control}
            name="challenges.legacySystems"
            render={({ field }) => (
              <FormItem className="flex items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormLabel className="text-sm font-medium text-gray-700">
                  Managing legacy systems
                </FormLabel>
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="challenges.integrationIssues"
            render={({ field }) => (
              <FormItem className="flex items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormLabel className="text-sm font-medium text-gray-700">
                  System integration issues
                </FormLabel>
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="challenges.dataManagement"
            render={({ field }) => (
              <FormItem className="flex items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormLabel className="text-sm font-medium text-gray-700">
                  Data management & analytics
                </FormLabel>
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="challenges.securityConcerns"
            render={({ field }) => (
              <FormItem className="flex items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormLabel className="text-sm font-medium text-gray-700">
                  Cybersecurity concerns
                </FormLabel>
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="challenges.lackOfSkills"
            render={({ field }) => (
              <FormItem className="flex items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormLabel className="text-sm font-medium text-gray-700">
                  Lack of technical skills
                </FormLabel>
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="challenges.highItCosts"
            render={({ field }) => (
              <FormItem className="flex items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormLabel className="text-sm font-medium text-gray-700">
                  High IT costs
                </FormLabel>
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="challenges.scalingInfrastructure"
            render={({ field }) => (
              <FormItem className="flex items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormLabel className="text-sm font-medium text-gray-700">
                  Scaling infrastructure
                </FormLabel>
              </FormItem>
            )}
          />
        </div>
      </div>
      
      <FormField
        control={control}
        name="challenges.priority"
        render={({ field }) => (
          <FormItem>
            <FormLabel>What's your top priority for technology improvement?</FormLabel>
            <Select 
              onValueChange={field.onChange} 
              defaultValue={field.value}
            >
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder="Select top priority" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="efficiency">Improving operational efficiency</SelectItem>
                <SelectItem value="costs">Reducing IT costs</SelectItem>
                <SelectItem value="customer">Enhancing customer experience</SelectItem>
                <SelectItem value="insights">Better business insights/analytics</SelectItem>
                <SelectItem value="security">Strengthening security/compliance</SelectItem>
                <SelectItem value="innovation">Accelerating innovation</SelectItem>
                <SelectItem value="automation">Automating manual processes</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
      
      <FormField
        control={control}
        name="challenges.specificChallenges"
        render={({ field }) => (
          <FormItem>
            <FormLabel>
              Describe a specific business process that you believe could benefit from AI or automation
            </FormLabel>
            <FormControl>
              <Textarea 
                placeholder="E.g., Customer support ticket routing, inventory forecasting, document processing..." 
                rows={4}
                {...field} 
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
