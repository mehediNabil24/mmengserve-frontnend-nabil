"use client";

import { Card, Alert, Typography, Space } from "antd";
import {
  InfoCircleOutlined,
  CheckCircleOutlined,
  WarningOutlined,
  CloseCircleOutlined,

  BulbFilled,
} from "@ant-design/icons";
const { Title, Text } = Typography;

export default function UsageInstructionsPage() {
  return (
    <div className="max-w-[1500px] mx-auto mb-6 px-4">
      <div>
        <Space direction="vertical" size="large" style={{ width: "100%" }}>
          {/* Usage Instructions Section */}
          <Card
            style={{ borderRadius: "8px", boxShadow: "none", border: "none" }}
            className="font-roboto"
          >
            <Space direction="vertical" size="middle" style={{ width: "100%" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <InfoCircleOutlined style={{ fontSize: "26px" }} />
                <Title
                  level={4}
                  className="font-roboto"
                  style={{ margin: 0, fontSize: "24px" }}
                >
                  Usage instructions
                </Title>
              </div>

              <Space
                direction="vertical"
                size="middle"
                style={{ width: "100%" }}
                className="font-roboto"
              >
                {/* Green Box */}
                <Alert
                  message={
                    <div>
                      <Text
                        className="text-[16px]"
                        strong
                        style={{ color: "#3B985D" }}
                      >
                        Green box:
                      </Text>
                      <Text
                        className="font-roboto text-[16px]"
                        style={{ color: "#3B985D", marginLeft: "4px" }}
                      >
                        Indicates that our system has successfully recognised this
                        part number. You have access to current pricing and can
                        proceed with adding this item to your cart or requesting a
                        quote. All product information is available and up-to-date.
                      </Text>
                    </div>
                  }
                  type="success"
                  showIcon
                  icon={<CheckCircleOutlined style={{ fontSize: "26px" }} />}
                  style={{ backgroundColor: "#B2DBC1", border: "1px solid #b7eb8f" }}
                />

                {/* Orange Box */}
                <Alert
                  message={
                    <div>
                      <Text className="text-[16px]" strong style={{ color: "#d46b08" }}>
                        Orange box:
                      </Text>
                      <Text
                        style={{ color: "#E96600", marginLeft: "4px" }}
                        className="font-roboto text-[16px]"
                      >
                        Indicates that multiple product variants or specifications are
                        available for this part number. Please click on the highlighted
                        cell to select the specific product variant you need. Once
                        selected, pricing and availability will be displayed.
                      </Text>
                    </div>
                  }
                  type="warning"
                  showIcon
                  icon={<WarningOutlined style={{ fontSize: "26px" }} />}
                  style={{ backgroundColor: "#FFD6B7" }}
                />

                {/* Red Box */}
                <Alert
                  message={
                    <div>
                      <Text
                        className="text-[16px]"
                        strong
                        style={{ color: "#C42626" }}
                      >
                        Red box:
                      </Text>
                      <Text
                        className="text-[16px] font-roboto font-normal"
                        style={{ color: "#C42626", marginLeft: "4px" }}
                      >
                        Indicates that this part number is not currently in our system.
                        This may be due to a typing error, discontinued product, or new
                        item not yet in our database. Please verify the part number or
                        contact our sales team via the Request Quote button for
                        assistance with alternative options.
                      </Text>
                    </div>
                  }
                  type="error"
                  showIcon
                  icon={<CloseCircleOutlined style={{ fontSize: "26px" }} />}
                  style={{ backgroundColor: "#FF9F9F" }}
                />

                {/* Pro Tips Section */}
                <Alert
                  message={
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                        <BulbFilled style={{ fontSize: "26px", color: "#FFD700" }} />
                        <Text strong className="text-[18px] font-roboto">
                          Pro Tips
                        </Text>
                      </div>
                      <ul className="list-disc list-inside text-[16px] font-roboto text-gray-700">
                        <li>Export your quote as PDF or Excel for internal approvals</li>
                        <li>Select your preferred Currency (GBP, EUR, USD)</li>
                        <li>Save quotes for up to 30 days for easy re-ordering</li>
                        <li>Contact support for bulk pricing or special requirements</li>
                      </ul>
                    </div>
                  }
                
                />
              </Space>
            </Space>
          </Card>
        </Space>
      </div>
    </div>
  );
}
