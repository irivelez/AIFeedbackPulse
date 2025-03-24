import { useFormContext } from "react-hook-form";
import { AssessmentFormData } from "@/types/assessment";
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

export function InfrastructureStep() {
  const { control } = useFormContext<AssessmentFormData>();

  return (
    <div className="space-y-6">
      <div>
        <FormLabel className="block text-sm font-medium text-gray-700 mb-3">
          Where is your IT infrastructure currently hosted?
        </FormLabel>
        <div className="space-y-3">
          <FormField
            control={control}
            name="infrastructure.onPremises"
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
                    On-premises
                  </FormLabel>
                  <p className="text-sm text-gray-500">
                    Your own data centers or servers
                  </p>
                </div>
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="infrastructure.privateCloud"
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
                    Private cloud
                  </FormLabel>
                  <p className="text-sm text-gray-500">
                    Dedicated cloud environment for your organization only
                  </p>
                </div>
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="infrastructure.publicCloud"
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
                    Public cloud
                  </FormLabel>
                  <p className="text-sm text-gray-500">
                    AWS, Azure, Google Cloud, etc.
                  </p>
                </div>
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="infrastructure.hybridCloud"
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
                    Hybrid cloud
                  </FormLabel>
                  <p className="text-sm text-gray-500">
                    Combination of on-premises and cloud services
                  </p>
                </div>
              </FormItem>
            )}
          />
        </div>
      </div>
      
      <div>
        <FormLabel className="block text-sm font-medium text-gray-700 mb-3">
          What software systems are critical to your business operations?
        </FormLabel>
        <div className="space-y-3">
          <FormField
            control={control}
            name="infrastructure.erp"
            render={({ field }) => (
              <FormItem className="flex items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormLabel className="text-sm font-medium text-gray-700">
                  ERP (Enterprise Resource Planning)
                </FormLabel>
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="infrastructure.crm"
            render={({ field }) => (
              <FormItem className="flex items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormLabel className="text-sm font-medium text-gray-700">
                  CRM (Customer Relationship Management)
                </FormLabel>
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="infrastructure.hrManagement"
            render={({ field }) => (
              <FormItem className="flex items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormLabel className="text-sm font-medium text-gray-700">
                  HR Management Systems
                </FormLabel>
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="infrastructure.ecommerce"
            render={({ field }) => (
              <FormItem className="flex items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormLabel className="text-sm font-medium text-gray-700">
                  E-commerce Platform
                </FormLabel>
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="infrastructure.supplyChain"
            render={({ field }) => (
              <FormItem className="flex items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormLabel className="text-sm font-medium text-gray-700">
                  Supply Chain Management
                </FormLabel>
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="infrastructure.customBuilt"
            render={({ field }) => (
              <FormItem className="flex items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormLabel className="text-sm font-medium text-gray-700">
                  Custom-built applications
                </FormLabel>
              </FormItem>
            )}
          />
        </div>
      </div>
      
      <FormField
        control={control}
        name="infrastructure.dataStorage"
        render={({ field }) => (
          <FormItem>
            <FormLabel>How do you primarily store and manage your business data?</FormLabel>
            <Select 
              onValueChange={field.onChange} 
              defaultValue={field.value}
            >
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder="Select primary data storage method" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="traditional">Traditional databases (SQL, Oracle, etc.)</SelectItem>
                <SelectItem value="cloud_db">Cloud databases</SelectItem>
                <SelectItem value="nosql">NoSQL databases (MongoDB, etc.)</SelectItem>
                <SelectItem value="data_warehouse">Data warehouse solutions</SelectItem>
                <SelectItem value="file_based">File-based storage systems</SelectItem>
                <SelectItem value="mixed">Mixed approach</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
