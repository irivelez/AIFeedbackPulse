import { useFormContext } from "react-hook-form";
import { AssessmentFormData } from "@/types/assessment";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";

export function ReadinessStep() {
  const { control } = useFormContext<AssessmentFormData>();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-gray-700 mb-4">
          Please rate your agreement with the following statements:
        </p>
        
        <div className="space-y-6">
          <FormField
            control={control}
            name="aiReadiness.dataQuality"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel>Our organization has clean, structured data available for analysis</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={(value) => field.onChange(parseInt(value))}
                    defaultValue={field.value.toString()}
                    className="flex flex-col sm:flex-row sm:space-x-4"
                  >
                    <FormItem className="flex items-center space-x-2">
                      <FormControl>
                        <RadioGroupItem value="1" />
                      </FormControl>
                      <FormLabel className="text-sm text-gray-700">Strongly disagree</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-2">
                      <FormControl>
                        <RadioGroupItem value="2" />
                      </FormControl>
                      <FormLabel className="text-sm text-gray-700">Disagree</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-2">
                      <FormControl>
                        <RadioGroupItem value="3" />
                      </FormControl>
                      <FormLabel className="text-sm text-gray-700">Neutral</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-2">
                      <FormControl>
                        <RadioGroupItem value="4" />
                      </FormControl>
                      <FormLabel className="text-sm text-gray-700">Agree</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-2">
                      <FormControl>
                        <RadioGroupItem value="5" />
                      </FormControl>
                      <FormLabel className="text-sm text-gray-700">Strongly agree</FormLabel>
                    </FormItem>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="aiReadiness.aiSkills"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel>We have staff with skills to implement and manage AI solutions</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={(value) => field.onChange(parseInt(value))}
                    defaultValue={field.value.toString()}
                    className="flex flex-col sm:flex-row sm:space-x-4"
                  >
                    <FormItem className="flex items-center space-x-2">
                      <FormControl>
                        <RadioGroupItem value="1" />
                      </FormControl>
                      <FormLabel className="text-sm text-gray-700">Strongly disagree</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-2">
                      <FormControl>
                        <RadioGroupItem value="2" />
                      </FormControl>
                      <FormLabel className="text-sm text-gray-700">Disagree</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-2">
                      <FormControl>
                        <RadioGroupItem value="3" />
                      </FormControl>
                      <FormLabel className="text-sm text-gray-700">Neutral</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-2">
                      <FormControl>
                        <RadioGroupItem value="4" />
                      </FormControl>
                      <FormLabel className="text-sm text-gray-700">Agree</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-2">
                      <FormControl>
                        <RadioGroupItem value="5" />
                      </FormControl>
                      <FormLabel className="text-sm text-gray-700">Strongly agree</FormLabel>
                    </FormItem>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="aiReadiness.leadership"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel>Our leadership team is committed to digital transformation initiatives</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={(value) => field.onChange(parseInt(value))}
                    defaultValue={field.value.toString()}
                    className="flex flex-col sm:flex-row sm:space-x-4"
                  >
                    <FormItem className="flex items-center space-x-2">
                      <FormControl>
                        <RadioGroupItem value="1" />
                      </FormControl>
                      <FormLabel className="text-sm text-gray-700">Strongly disagree</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-2">
                      <FormControl>
                        <RadioGroupItem value="2" />
                      </FormControl>
                      <FormLabel className="text-sm text-gray-700">Disagree</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-2">
                      <FormControl>
                        <RadioGroupItem value="3" />
                      </FormControl>
                      <FormLabel className="text-sm text-gray-700">Neutral</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-2">
                      <FormControl>
                        <RadioGroupItem value="4" />
                      </FormControl>
                      <FormLabel className="text-sm text-gray-700">Agree</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-2">
                      <FormControl>
                        <RadioGroupItem value="5" />
                      </FormControl>
                      <FormLabel className="text-sm text-gray-700">Strongly agree</FormLabel>
                    </FormItem>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>
      
      <div>
        <FormLabel className="block text-sm font-medium text-gray-700 mb-3">
          Which AI capabilities are you most interested in implementing?
        </FormLabel>
        <div className="space-y-3">
          <FormField
            control={control}
            name="aiReadiness.nlp"
            render={({ field }) => (
              <FormItem className="flex items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel className="text-sm font-medium text-gray-700">
                    Natural Language Processing
                  </FormLabel>
                  <p className="text-sm text-gray-500">
                    For chatbots, document analysis, sentiment analysis
                  </p>
                </div>
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="aiReadiness.ml"
            render={({ field }) => (
              <FormItem className="flex items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel className="text-sm font-medium text-gray-700">
                    Predictive Analytics/Machine Learning
                  </FormLabel>
                  <p className="text-sm text-gray-500">
                    For forecasting, pattern recognition, decision support
                  </p>
                </div>
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="aiReadiness.computerVision"
            render={({ field }) => (
              <FormItem className="flex items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel className="text-sm font-medium text-gray-700">
                    Computer Vision
                  </FormLabel>
                  <p className="text-sm text-gray-500">
                    For image/video analysis, quality control
                  </p>
                </div>
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="aiReadiness.rpa"
            render={({ field }) => (
              <FormItem className="flex items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel className="text-sm font-medium text-gray-700">
                    Robotic Process Automation
                  </FormLabel>
                  <p className="text-sm text-gray-500">
                    For automating repetitive tasks
                  </p>
                </div>
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="aiReadiness.recommendationSystems"
            render={({ field }) => (
              <FormItem className="flex items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel className="text-sm font-medium text-gray-700">
                    Recommendation Systems
                  </FormLabel>
                  <p className="text-sm text-gray-500">
                    For personalization, cross-selling
                  </p>
                </div>
              </FormItem>
            )}
          />
        </div>
      </div>
    </div>
  );
}
