/* eslint-disable @typescript-eslint/no-unused-vars */

import React, { useState } from 'react';
import { union } from '@/assets';
import { DownloadOutlined } from '@ant-design/icons';
import { Button, Col, Row, Space, Typography } from 'antd';
import Image from 'next/image';
import { BsSend } from 'react-icons/bs';
import { MdAddCircleOutline } from 'react-icons/md';
import RFQModal from './RFQ-Modal';
import { ProductRow } from '@/types';
const { Title, Text } = Typography;
import { FaRegSave, FaRegTrashAlt } from 'react-icons/fa';
import Link from 'next/link';
import { toast } from 'sonner';

type TopBarProps = {
  dataSource: ProductRow[];
  setDataSource: React.Dispatch<React.SetStateAction<ProductRow[]>>;
};

const TopBar: React.FC<TopBarProps> = ({ dataSource:_dataSource, setDataSource }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
 
  const handleAddToCart = () => {
    const storedCount = localStorage.getItem("clickCount");
    const currentCount = storedCount ? parseInt(storedCount, 10) : 0;
    const newCount = currentCount + 1;

    localStorage.setItem("clickCount", newCount.toString());
    toast.success("Product added to cart successfully!");
    window.dispatchEvent(new Event("cartUpdated"));
  };

  return (
    <div>
      <div style={{ padding: '10px 16px' }}>
        <Title
          level={4}
          style={{
            margin: 0,
            color: '#00698C',
            background: "#D4E0F6",
            marginBottom: '12px',
            padding: '12px 24px',
            borderRadius: '8px',
            fontSize: 'clamp(14px, 2vw, 18px)',
          }}
          className="font-roboto p-3 rounded-xl"
        >
          Total: 1,282 EUR | Pricing Excludes Shipping Cost: 2,200 EUR | Order Total: 3,482 EUR (Exc. Vat)
        </Title>

        <p
          className="flex gap-2 items-center font-roboto text-base border border-black"
          style={{ padding: '12px 24px', borderRadius: '8px', marginBottom: 16, color:"#222934" }}
        >
          <Image src={union} alt="union" width={50} height={50} className="w-4" />
          Pricing excludes shipping. Delivery options and costs will be provided upon order confirmation
        </p>

        <div>
          <Row gutter={[8, 8]} justify="space-between" align="bottom" wrap>
            <Col xs={24} sm={24} md={16}>
              <Row gutter={[16, 8]} wrap>
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-justify', flexWrap: 'wrap' }}>
                  <Col>
                    <Space direction="vertical" size={4}>
                      <Text style={{ color: '#222934', fontSize: 16 }} strong className="font-roboto">
                        Download Quotation
                      </Text>
                      <Space size={8}>
                        <Button 
                          size="small" 
                          icon={<DownloadOutlined />} 
                          className="font-roboto  bg-[#222934] text-white py-4 h-10"
                        >
                          .XLS
                        </Button>
                        <Button 
                          size="small" 
                          icon={<DownloadOutlined />} 
                          className="font-roboto  text-black  py-4 h-10"
                        >
                          .PDF
                        </Button>
                      </Space>
                    </Space>
                  </Col>

                  <Col>
                    <Space direction="vertical" size={4}>
                      <Text style={{ color: '#222934', fontSize: 16 }} strong className="font-roboto">
                        Select Currency
                      </Text>
                      <Button.Group size="small">
                        <Button
                          className="font-roboto  bg-[#222934] text-white  py-4 h-10"
                          style={{
                            background: '#222934',
                            borderColor: '#00698C',
                            color: '#fff',
                          }}
                          type="primary"
                        >
                          GBP
                        </Button>
                        <Button className="font-roboto  text-black  py-4 h-10">
                          EUR
                        </Button>
                        <Button className="font-roboto  text-black  py-4 h-10">
                          USD
                        </Button>
                      </Button.Group>
                    </Space>
                  </Col>

                  <Col>
                    <div className="flex ml-0 md:ml-0 lg:ml-0 2xl:ml-28  gap-4 mt-6">
                      <Button
                        onClick={() => setIsModalOpen(true)}
                        className="font-roboto p-2 px-4 h-10 w-[150px]"
                        type="primary"
                        icon={<BsSend />}
                        style={{
                          background: '#222934',
                          borderColor: '#434343',
                          color: '#ffffff',
                        }}
                      >
                        Request Quote
                      </Button>

                      <Button
                        onClick={handleAddToCart}
                        className="font-roboto p-2 px-4 h-10 w-[150px]"
                        type="primary"
                        icon={<MdAddCircleOutline />}
                        style={{
                          background: '#FFD83C',
                          fontWeight: '500',
                          color: '#222934',
                        }}
                      >
                        Add to Cart
                      </Button>

                      <Link href="/saveOrder">
                        <Button
                          className="font-roboto p-2 px-4 h-10 w-[150px] border border-black"
                          type="primary"
                          icon={<FaRegSave />}
                          style={{
                            background: '#ffff',
                            fontWeight: '500',
                            color: '#222934',
                          }}
                        >
                          Save Quote
                        </Button>
                      </Link>
                    </div>
                    <RFQModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
                  </Col>
                </div>
              </Row>
            </Col>

            <Col
              xs={24}
              sm={24}
              md={8}
              style={{
                display: 'flex ',
                justifyContent: 'flex-end',
                alignItems: 'center',
              }}
            >
              <Button
                danger
                type="text"
                className="font-roboto font-medium h-10 w-[150px]"
                onClick={() => {
                  setDataSource((prev) =>
                    prev.map((row) => ({
                      ...row,
                      productName: '',
                      brand: '',
                      quantity: '',
                      price: '',
                      eta: '',
                      total: '',
                      hsCode: '',
                      coo: '',
                      weight: '',
                      isProductValid: undefined,
                    }))
                  );
                }}
                style={{
                  padding: '4px 8px',
                  border: '1px solid red',
                  fontFamily: 'Roboto',
                  fontSize: '16px',
                  fontWeight: 'semibold',
                  color: '#DB4734',
                }}
              >
                Clear All Rows
                <FaRegTrashAlt className='text-[#DB4734] text-[17px] ml-2' />
              </Button>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
};

export default TopBar;